const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const { sql, poolPromise } = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

// Các giá trị cấu hình dùng chung
const JWT_SECRET = process.env.JWT_SECRET || "dev_secret_change_in_env";
const SO_LAN_SAI_TOI_DA = 5;
const SO_PHUT_KHOA = 15;
const PORT = Number(process.env.PORT || 3000);

// ===== CÁC HÀM PHỤ TRỢ =====

// Chuyển loại giao dịch sang dạng lưu trong SQL Server
function doiLoaiChoSQL(loai) {
  const chu = String(loai || "")
    .trim()
    .toLowerCase();

  if (chu === "income") {
    return "Income";
  }

  if (chu === "expense") {
    return "Expense";
  }

  return null;
}

// Chuyển loại giao dịch sang dạng Frontend sử dụng
function doiLoaiChoWeb(loai) {
  return String(loai || "").toLowerCase();
}

// Chuyển ngày thành chuỗi YYYY-MM-DD
function doiNgayThanhChu(ngay) {
  return new Date(ngay).toISOString().slice(0, 10);
}

// Kiểm tra ngày có hợp lệ theo lịch hay không
function laNgayHopLe(chuoi) {
  if (typeof chuoi !== "string") {
    return false;
  }

  if (!/^\d{4}-\d{2}-\d{2}$/.test(chuoi)) {
    return false;
  }

  const nam = Number(chuoi.slice(0, 4));
  const thang = Number(chuoi.slice(5, 7));
  const ngay = Number(chuoi.slice(8, 10));

  if (nam < 1 || thang < 1 || thang > 12) {
    return false;
  }

  let soNgayToiDa = 31;

  if (thang === 4 || thang === 6 || thang === 9 || thang === 11) {
    soNgayToiDa = 30;
  } else if (thang === 2) {
    const namNhuan = nam % 400 === 0 || (nam % 4 === 0 && nam % 100 !== 0);

    if (namNhuan) {
      soNgayToiDa = 29;
    } else {
      soNgayToiDa = 28;
    }
  }

  if (ngay < 1 || ngay > soNgayToiDa) {
    return false;
  }

  return true;
}

// Kiểm tra tháng theo định dạng YYYY-MM
function laThangHopLe(chuoi) {
  if (typeof chuoi !== "string") {
    return false;
  }

  if (!/^\d{4}-\d{2}$/.test(chuoi)) {
    return false;
  }

  const nam = Number(chuoi.slice(0, 4));
  const thang = Number(chuoi.slice(5, 7));

  if (nam < 1 || thang < 1 || thang > 12) {
    return false;
  }

  return true;
}

// Lấy ghi chú từ dữ liệu Frontend gửi lên
function layGhiChuChoSQL(duLieu) {
  let ghiChu = "";

  if (duLieu.note) {
    ghiChu = String(duLieu.note).trim();
  } else if (duLieu.description) {
    ghiChu = String(duLieu.description).trim();
  }

  if (ghiChu === "") {
    return null;
  }

  return ghiChu;
}

// Lấy tên danh mục từ dữ liệu Frontend
function layTenDanhMuc(duLieu) {
  if (duLieu.category) {
    return String(duLieu.category).trim();
  }

  if (duLieu.categoryName) {
    return String(duLieu.categoryName).trim();
  }

  return "";
}

// Lấy ngày giao dịch từ dữ liệu Frontend
function layNgayGiaoDich(duLieu) {
  if (duLieu.date) {
    return String(duLieu.date).trim();
  }

  if (duLieu.transDate) {
    return String(duLieu.transDate).trim();
  }

  return "";
}

// Kiểm tra người dùng đã đăng nhập hay chưa
function kiemTraDangNhap(req, res, next) {
  const header = req.headers.authorization || "";

  if (!header.startsWith("Bearer ")) {
    return res.status(401).json({
      message: "Vui lòng đăng nhập để tiếp tục.",
    });
  }

  const token = header.slice(7);

  try {
    const thongTinVe = jwt.verify(token, JWT_SECRET);

    req.user = thongTinVe;

    next();
  } catch (err) {
    return res.status(401).json({
      message: "Phiên đăng nhập không hợp lệ hoặc đã hết hạn.",
    });
  }
}

// Tìm danh mục theo tên và loại
// Nếu chưa có thì tự động thêm mới
async function layHoacTaoDanhMuc(pool, userId, tenDanhMuc, loaiSQL) {
  const truyVanTim = pool.request();

  truyVanTim.input("userId", sql.Int, userId);
  truyVanTim.input("name", sql.NVarChar(100), tenDanhMuc);
  truyVanTim.input("type", sql.VarChar(10), loaiSQL);

  const ketQuaTim = await truyVanTim.query(`
    SELECT MaDanhMuc
    FROM DanhMuc
    WHERE MaNguoiDung = @userId
      AND TenDanhMuc = @name
      AND LoaiDanhMuc = @type
  `);

  if (ketQuaTim.recordset.length > 0) {
    return ketQuaTim.recordset[0].MaDanhMuc;
  }

  const truyVanThem = pool.request();

  truyVanThem.input("userId", sql.Int, userId);
  truyVanThem.input("name", sql.NVarChar(100), tenDanhMuc);
  truyVanThem.input("type", sql.VarChar(10), loaiSQL);

  const ketQuaThem = await truyVanThem.query(`
    INSERT INTO DanhMuc (MaNguoiDung, TenDanhMuc, LoaiDanhMuc)
    OUTPUT INSERTED.MaDanhMuc
    VALUES (@userId, @name, @type)
  `);

  return ketQuaThem.recordset[0].MaDanhMuc;
}

// ===== 1. KIỂM TRA KẾT NỐI SQL SERVER =====
async function kiemTraKetNoi(req, res) {
  try {
    const pool = await poolPromise;
    const truyVan = pool.request();

    const ketQua = await truyVan.query("SELECT DB_NAME() AS dbName");

    res.json({
      status: "ok",
      database: ketQua.recordset[0].dbName,
    });
  } catch (err) {
    console.log("Lỗi kiểm tra kết nối DB:", err);

    res.status(500).json({
      message: "Không kết nối được SQL Server.",
    });
  }
}

// ===== 2. ĐĂNG KÝ TÀI KHOẢN =====
async function dangKy(req, res) {
  try {
    // Bước 1: Lấy dữ liệu
    const duLieu = req.body || {};

    let fullName = "";

    if (duLieu.fullName) {
      fullName = String(duLieu.fullName).trim();
    } else if (duLieu.fullname) {
      fullName = String(duLieu.fullname).trim();
    }

    let email = "";

    if (duLieu.email) {
      email = String(duLieu.email).trim().toLowerCase();
    }

    let password = "";

    if (duLieu.password) {
      password = String(duLieu.password);
    }

    // Bước 2: Kiểm tra dữ liệu
    if (fullName === "") {
      return res.status(400).json({
        message: "Vui lòng nhập họ tên.",
      });
    }

    if (email === "") {
      return res.status(400).json({
        message: "Vui lòng nhập email.",
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        message: "Mật khẩu phải có ít nhất 6 ký tự.",
      });
    }

    // Bước 3: Băm mật khẩu
    const matKhauDaBam = await bcrypt.hash(password, 10);

    const pool = await poolPromise;
    const truyVan = pool.request();

    truyVan.input("fullName", sql.NVarChar(100), fullName);
    truyVan.input("email", sql.VarChar(150), email);
    truyVan.input("passwordHash", sql.VarChar(255), matKhauDaBam);

    const ketQua = await truyVan.query(`
      INSERT INTO NguoiDung (HoTen, Email, MatKhauMaHoa)
      OUTPUT INSERTED.MaNguoiDung, INSERTED.HoTen, INSERTED.Email
      VALUES (@fullName, @email, @passwordHash)
    `);

    // Bước 4: Trả kết quả về Frontend
    const nguoiMoi = ketQua.recordset[0];

    res.status(201).json({
      message: "Đăng ký thành công.",
      user: {
        id: nguoiMoi.MaNguoiDung,
        fullName: nguoiMoi.HoTen,
        email: nguoiMoi.Email,
      },
    });
  } catch (err) {
    // Kiểm tra lỗi trùng email
    if (err.number === 2627 || err.number === 2601) {
      return res.status(409).json({
        message: "Email đã được sử dụng.",
      });
    }

    console.log("Lỗi đăng ký:", err);

    res.status(500).json({
      message: "Lỗi máy chủ nội bộ.",
    });
  }
}

// ===== 3. ĐĂNG NHẬP =====
async function dangNhap(req, res) {
  try {
    // Bước 1: Lấy dữ liệu
    const duLieu = req.body || {};
    const LOI_CHUNG = "Email hoặc mật khẩu không chính xác.";

    let email = "";

    if (duLieu.email) {
      email = String(duLieu.email).trim().toLowerCase();
    }

    let password = "";

    if (duLieu.password) {
      password = String(duLieu.password);
    }

    // Bước 2: Kiểm tra rỗng
    if (email === "" || password === "") {
      return res.status(400).json({
        message: "Vui lòng nhập email và mật khẩu.",
      });
    }

    // Bước 3: Tìm người dùng trong SQL Server
    const pool = await poolPromise;
    const truyVanTim = pool.request();

    truyVanTim.input("email", sql.VarChar(150), email);

    const ketQua = await truyVanTim.query(`
      SELECT
        MaNguoiDung,
        HoTen,
        Email,
        MatKhauMaHoa,
        SoLanDangNhapSai,
        ThoiGianMoKhoa,
        GETDATE() AS GioHienTai
      FROM NguoiDung
      WHERE Email = @email
    `);

    if (ketQua.recordset.length === 0) {
      return res.status(401).json({
        message: LOI_CHUNG,
      });
    }

    const user = ketQua.recordset[0];

    // Kiểm tra tài khoản có đang bị khóa hay không
    if (user.ThoiGianMoKhoa !== null) {
      const gioMoKhoa = new Date(user.ThoiGianMoKhoa);
      const gioHienTai = new Date(user.GioHienTai);

      if (gioMoKhoa > gioHienTai) {
        return res.status(423).json({
          message:
            "Tài khoản tạm thời bị khóa do đăng nhập sai nhiều lần. Vui lòng thử lại sau.",
        });
      }
    }

    // So sánh mật khẩu
    const dungMatKhau = await bcrypt.compare(password, user.MatKhauMaHoa);

    if (!dungMatKhau) {
      // Nếu giá trị trong SQL là NULL thì tính từ 0
      let soLanSaiCu = Number(user.SoLanDangNhapSai);

      if (isNaN(soLanSaiCu)) {
        soLanSaiCu = 0;
      }

      const soLanSaiMoi = soLanSaiCu + 1;

      const truyVanSai = pool.request();

      truyVanSai.input("userId", sql.Int, user.MaNguoiDung);
      truyVanSai.input("fails", sql.Int, soLanSaiMoi);

      // Sai đủ số lần quy định thì khóa tài khoản
      if (soLanSaiMoi >= SO_LAN_SAI_TOI_DA) {
        truyVanSai.input("lockMin", sql.Int, SO_PHUT_KHOA);

        await truyVanSai.query(`
          UPDATE NguoiDung
          SET SoLanDangNhapSai = @fails,
              ThoiGianMoKhoa = DATEADD(MINUTE, @lockMin, GETDATE())
          WHERE MaNguoiDung = @userId
        `);

        return res.status(423).json({
          message:
            "Đăng nhập sai " +
            SO_LAN_SAI_TOI_DA +
            " lần liên tiếp. Tài khoản bị tạm khóa " +
            SO_PHUT_KHOA +
            " phút.",
        });
      }

      // Chưa tới số lần tối đa thì tăng bộ đếm
      await truyVanSai.query(`
        UPDATE NguoiDung
        SET SoLanDangNhapSai = @fails
        WHERE MaNguoiDung = @userId
      `);

      return res.status(401).json({
        message: LOI_CHUNG,
      });
    }

    // Đăng nhập đúng: đặt lại số lần sai và mở khóa
    const truyVanReset = pool.request();

    truyVanReset.input("userId", sql.Int, user.MaNguoiDung);

    await truyVanReset.query(`
      UPDATE NguoiDung
      SET SoLanDangNhapSai = 0,
          ThoiGianMoKhoa = NULL
      WHERE MaNguoiDung = @userId
    `);

    // Bước 4: Tạo JWT có thời hạn 2 giờ
    const token = jwt.sign(
      {
        userId: user.MaNguoiDung,
        email: user.Email,
        fullName: user.HoTen,
      },
      JWT_SECRET,
      {
        expiresIn: "2h",
      },
    );

    res.json({
      token: token,
      user: {
        id: user.MaNguoiDung,
        fullName: user.HoTen,
        email: user.Email,
      },
    });
  } catch (err) {
    console.log("Lỗi đăng nhập:", err);

    res.status(500).json({
      message: "Lỗi máy chủ nội bộ.",
    });
  }
}

// ===== 4. ĐĂNG XUẤT =====
function dangXuat(req, res) {
  // Frontend xóa token trong localStorage
  res.json({
    message: "Đăng xuất thành công.",
  });
}

// ===== 5. LẤY DANH MỤC =====
async function layDanhMuc(req, res) {
  try {
    const loaiSQL = doiLoaiChoSQL(req.query.type);

    const pool = await poolPromise;
    const truyVan = pool.request();

    truyVan.input("userId", sql.Int, req.user.userId);

    let cauSQL = `
      SELECT MaDanhMuc, TenDanhMuc, LoaiDanhMuc
      FROM DanhMuc
      WHERE MaNguoiDung = @userId
    `;

    if (loaiSQL !== null) {
      truyVan.input("type", sql.VarChar(10), loaiSQL);

      cauSQL += " AND LoaiDanhMuc = @type";
    }

    cauSQL += " ORDER BY LoaiDanhMuc, TenDanhMuc";

    const ketQua = await truyVan.query(cauSQL);

    const danhSach = [];

    for (let i = 0; i < ketQua.recordset.length; i++) {
      const dong = ketQua.recordset[i];

      danhSach.push({
        id: dong.MaDanhMuc,
        name: dong.TenDanhMuc,
        type: doiLoaiChoWeb(dong.LoaiDanhMuc),
      });
    }

    res.json(danhSach);
  } catch (err) {
    console.log("Lỗi lấy danh mục:", err);

    res.status(500).json({
      message: "Lỗi máy chủ nội bộ.",
    });
  }
}

// ===== 6. LẤY SỐ LIỆU DASHBOARD =====
async function layDashboard(req, res) {
  try {
    // Kiểm tra tháng lọc
    const thangLoc = req.query.month;

    if (thangLoc && !laThangHopLe(thangLoc)) {
      return res.status(400).json({
        message: "Tháng phải theo định dạng YYYY-MM.",
      });
    }

    // Lấy giao dịch của người đang đăng nhập
    const pool = await poolPromise;
    const truyVan = pool.request();

    truyVan.input("userId", sql.Int, req.user.userId);

    const ketQua = await truyVan.query(`
      SELECT
        G.MaGiaoDich,
        G.NgayGiaoDich,
        D.TenDanhMuc,
        D.LoaiDanhMuc,
        G.SoTien,
        G.MoTa
      FROM GiaoDich G
      JOIN DanhMuc D ON G.MaDanhMuc = D.MaDanhMuc
      WHERE G.MaNguoiDung = @userId
      ORDER BY G.NgayGiaoDich DESC, G.MaGiaoDich DESC
    `);

    // Tính tổng thu, tổng chi
    let tongThu = 0;
    let tongChi = 0;

    const ganNhat = [];

    for (let i = 0; i < ketQua.recordset.length; i++) {
      const dong = ketQua.recordset[i];

      const ngayChu = doiNgayThanhChu(dong.NgayGiaoDich);

      // Nếu có lọc tháng thì bỏ qua giao dịch khác tháng
      if (thangLoc && !ngayChu.startsWith(thangLoc)) {
        continue;
      }

      const soTien = Number(dong.SoTien);

      if (dong.LoaiDanhMuc === "Income") {
        tongThu += soTien;
      } else {
        tongChi += soTien;
      }

      // Lấy tối đa 5 giao dịch gần nhất
      if (ganNhat.length < 5) {
        let ghiChu = dong.MoTa;

        if (ghiChu === null) {
          ghiChu = "";
        }

        ganNhat.push({
          id: dong.MaGiaoDich,
          date: ngayChu,
          category: dong.TenDanhMuc,
          type: doiLoaiChoWeb(dong.LoaiDanhMuc),
          note: ghiChu,
          amount: soTien,
        });
      }
    }

    // Trả kết quả về Frontend
    const soDu = tongThu - tongChi;

    res.json({
      totalIncome: tongThu,
      totalExpense: tongChi,
      balance: soDu,
      recentTransactions: ganNhat,
    });
  } catch (err) {
    console.log("Lỗi lấy dashboard:", err);

    res.status(500).json({
      message: "Lỗi máy chủ nội bộ.",
    });
  }
}

// ===== 7. LẤY VÀ LỌC DANH SÁCH GIAO DỊCH =====
async function layDanhSachGiaoDich(req, res) {
  try {
    // Bước 1: Lấy các điều kiện lọc
    const tuKhoaGoc = req.query.keyword;
    const loai = req.query.type;
    const thangLoc = req.query.month;
    const tuNgay = req.query.fromDate;
    const denNgay = req.query.toDate;

    // Bước 2: Kiểm tra dữ liệu lọc
    if (thangLoc && !laThangHopLe(thangLoc)) {
      return res.status(400).json({
        message: "Tháng phải theo định dạng YYYY-MM.",
      });
    }

    if (tuNgay && !laNgayHopLe(tuNgay)) {
      return res.status(400).json({
        message: "fromDate phải theo định dạng YYYY-MM-DD.",
      });
    }

    if (denNgay && !laNgayHopLe(denNgay)) {
      return res.status(400).json({
        message: "toDate phải theo định dạng YYYY-MM-DD.",
      });
    }

    if (tuNgay && denNgay && tuNgay > denNgay) {
      return res.status(400).json({
        message: "Khoảng ngày lọc không hợp lệ.",
      });
    }

    // Bước 3: Tạo câu truy vấn SQL
    const pool = await poolPromise;
    const truyVan = pool.request();

    truyVan.input("userId", sql.Int, req.user.userId);

    let cauSQL = `
      SELECT
        G.MaGiaoDich,
        G.NgayGiaoDich,
        D.TenDanhMuc,
        D.LoaiDanhMuc,
        G.SoTien,
        G.MoTa
      FROM GiaoDich G
      JOIN DanhMuc D ON G.MaDanhMuc = D.MaDanhMuc
      WHERE G.MaNguoiDung = @userId
    `;

    // Lọc theo loại giao dịch
    if (loai) {
      const loaiSQL = doiLoaiChoSQL(loai);

      if (loaiSQL !== null) {
        truyVan.input("type", sql.VarChar(10), loaiSQL);

        cauSQL += " AND D.LoaiDanhMuc = @type";
      }
    }

    // Lọc theo tháng
    if (thangLoc) {
      const nam = Number(thangLoc.slice(0, 4));
      const thang = Number(thangLoc.slice(5, 7));

      truyVan.input("nam", sql.Int, nam);
      truyVan.input("thang", sql.Int, thang);

      cauSQL +=
        " AND YEAR(G.NgayGiaoDich) = @nam AND MONTH(G.NgayGiaoDich) = @thang";
    }

    // Lọc từ ngày
    if (tuNgay) {
      truyVan.input("fromDate", sql.VarChar(10), tuNgay);

      cauSQL += " AND G.NgayGiaoDich >= CAST(@fromDate AS DATE)";
    }

    // Lọc đến ngày
    if (denNgay) {
      truyVan.input("toDate", sql.VarChar(10), denNgay);

      cauSQL += " AND G.NgayGiaoDich <= CAST(@toDate AS DATE)";
    }

    // Tìm kiếm theo ghi chú hoặc danh mục
    if (tuKhoaGoc) {
      const tuKhoa = String(tuKhoaGoc).trim();

      if (tuKhoa !== "") {
        truyVan.input("keyword", sql.NVarChar(255), "%" + tuKhoa + "%");

        cauSQL += " AND (G.MoTa LIKE @keyword OR D.TenDanhMuc LIKE @keyword)";
      }
    }

    cauSQL += " ORDER BY G.NgayGiaoDich DESC, G.MaGiaoDich DESC";

    const ketQua = await truyVan.query(cauSQL);

    // Bước 4: Chuyển dữ liệu thành mảng
    const danhSach = [];

    for (let i = 0; i < ketQua.recordset.length; i++) {
      const dong = ketQua.recordset[i];

      let ghiChu = dong.MoTa;

      if (ghiChu === null) {
        ghiChu = "";
      }

      danhSach.push({
        id: dong.MaGiaoDich,
        date: doiNgayThanhChu(dong.NgayGiaoDich),
        category: dong.TenDanhMuc,
        type: doiLoaiChoWeb(dong.LoaiDanhMuc),
        amount: Number(dong.SoTien),
        note: ghiChu,
      });
    }

    res.json(danhSach);
  } catch (err) {
    console.log("Lỗi lấy danh sách giao dịch:", err);

    res.status(500).json({
      message: "Lỗi máy chủ nội bộ.",
    });
  }
}

// ===== 8. THÊM GIAO DỊCH =====
async function themGiaoDich(req, res) {
  try {
    // Bước 1: Lấy dữ liệu
    const duLieu = req.body || {};

    const loaiSQL = doiLoaiChoSQL(duLieu.type);
    const tenDanhMuc = layTenDanhMuc(duLieu);
    const soTien = Number(duLieu.amount);
    const ngay = layNgayGiaoDich(duLieu);
    const ghiChuSQL = layGhiChuChoSQL(duLieu);

    // Bước 2: Kiểm tra dữ liệu
    if (loaiSQL === null) {
      return res.status(400).json({
        message: "Loại giao dịch phải là income hoặc expense.",
      });
    }

    if (tenDanhMuc === "") {
      return res.status(400).json({
        message: "Vui lòng nhập tên danh mục.",
      });
    }

    if (isNaN(soTien) || soTien <= 0) {
      return res.status(400).json({
        message: "Số tiền phải lớn hơn 0.",
      });
    }

    if (!laNgayHopLe(ngay)) {
      return res.status(400).json({
        message: "Ngày giao dịch không hợp lệ.",
      });
    }

    // Bước 3: Lấy mã danh mục
    const pool = await poolPromise;

    const maDanhMuc = await layHoacTaoDanhMuc(
      pool,
      req.user.userId,
      tenDanhMuc,
      loaiSQL,
    );

    // Thêm giao dịch vào SQL Server
    const truyVan = pool.request();

    truyVan.input("userId", sql.Int, req.user.userId);
    truyVan.input("catId", sql.Int, maDanhMuc);
    truyVan.input("amount", sql.Decimal(18, 2), soTien);
    truyVan.input("note", sql.NVarChar(255), ghiChuSQL);
    truyVan.input("date", sql.VarChar(10), ngay);

    const ketQua = await truyVan.query(`
      INSERT INTO GiaoDich
        (MaNguoiDung, MaDanhMuc, SoTien, MoTa, NgayGiaoDich)
      OUTPUT INSERTED.MaGiaoDich
      VALUES
        (@userId, @catId, @amount, @note, CAST(@date AS DATE))
    `);

    // Bước 4: Trả kết quả về Frontend
    let ghiChuTraVe = "";

    if (ghiChuSQL !== null) {
      ghiChuTraVe = ghiChuSQL;
    }

    res.status(201).json({
      id: ketQua.recordset[0].MaGiaoDich,
      date: ngay,
      category: tenDanhMuc,
      type: doiLoaiChoWeb(loaiSQL),
      amount: soTien,
      note: ghiChuTraVe,
    });
  } catch (err) {
    console.log("Lỗi thêm giao dịch:", err);

    res.status(500).json({
      message: "Lỗi máy chủ nội bộ.",
    });
  }
}

// ===== 9. SỬA GIAO DỊCH =====
async function suaGiaoDich(req, res) {
  try {
    // Bước 1: Lấy ID và dữ liệu
    const id = Number(req.params.id);
    const duLieu = req.body || {};

    const loaiSQL = doiLoaiChoSQL(duLieu.type);
    const tenDanhMuc = layTenDanhMuc(duLieu);
    const soTien = Number(duLieu.amount);
    const ngay = layNgayGiaoDich(duLieu);
    const ghiChuSQL = layGhiChuChoSQL(duLieu);

    // Bước 2: Kiểm tra dữ liệu
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        message: "ID giao dịch không hợp lệ.",
      });
    }

    if (loaiSQL === null) {
      return res.status(400).json({
        message: "Loại giao dịch phải là income hoặc expense.",
      });
    }

    if (tenDanhMuc === "") {
      return res.status(400).json({
        message: "Vui lòng nhập tên danh mục.",
      });
    }

    if (isNaN(soTien) || soTien <= 0) {
      return res.status(400).json({
        message: "Số tiền phải lớn hơn 0.",
      });
    }

    if (!laNgayHopLe(ngay)) {
      return res.status(400).json({
        message: "Ngày giao dịch không hợp lệ.",
      });
    }

    // Bước 3: Kiểm tra giao dịch thuộc về người đang đăng nhập
    const pool = await poolPromise;

    const truyVanTim = pool.request();

    truyVanTim.input("id", sql.Int, id);
    truyVanTim.input("userId", sql.Int, req.user.userId);

    const kiemTra = await truyVanTim.query(`
      SELECT MaGiaoDich
      FROM GiaoDich
      WHERE MaGiaoDich = @id
        AND MaNguoiDung = @userId
    `);

    if (kiemTra.recordset.length === 0) {
      return res.status(404).json({
        message: "Không tìm thấy giao dịch.",
      });
    }

    // Lấy mã danh mục
    const maDanhMuc = await layHoacTaoDanhMuc(
      pool,
      req.user.userId,
      tenDanhMuc,
      loaiSQL,
    );

    // Cập nhật giao dịch
    const truyVanSua = pool.request();

    truyVanSua.input("id", sql.Int, id);
    truyVanSua.input("userId", sql.Int, req.user.userId);
    truyVanSua.input("catId", sql.Int, maDanhMuc);
    truyVanSua.input("amount", sql.Decimal(18, 2), soTien);
    truyVanSua.input("note", sql.NVarChar(255), ghiChuSQL);
    truyVanSua.input("date", sql.VarChar(10), ngay);

    await truyVanSua.query(`
      UPDATE GiaoDich
      SET MaDanhMuc = @catId,
          SoTien = @amount,
          MoTa = @note,
          NgayGiaoDich = CAST(@date AS DATE)
      WHERE MaGiaoDich = @id
        AND MaNguoiDung = @userId
    `);

    // Bước 4: Trả dữ liệu về Frontend
    let ghiChuTraVe = "";

    if (ghiChuSQL !== null) {
      ghiChuTraVe = ghiChuSQL;
    }

    res.json({
      id: id,
      date: ngay,
      category: tenDanhMuc,
      type: doiLoaiChoWeb(loaiSQL),
      amount: soTien,
      note: ghiChuTraVe,
    });
  } catch (err) {
    console.log("Lỗi sửa giao dịch:", err);

    res.status(500).json({
      message: "Lỗi máy chủ nội bộ.",
    });
  }
}

// ===== 10. XÓA GIAO DỊCH =====
async function xoaGiaoDich(req, res) {
  try {
    // Bước 1: Lấy ID
    const id = Number(req.params.id);

    // Bước 2: Kiểm tra ID
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        message: "ID giao dịch không hợp lệ.",
      });
    }

    // Bước 3: Xóa giao dịch của đúng người dùng
    const pool = await poolPromise;
    const truyVan = pool.request();

    truyVan.input("id", sql.Int, id);
    truyVan.input("userId", sql.Int, req.user.userId);

    const ketQua = await truyVan.query(`
      DELETE FROM GiaoDich
      WHERE MaGiaoDich = @id
        AND MaNguoiDung = @userId
    `);

    if (ketQua.rowsAffected[0] === 0) {
      return res.status(404).json({
        message: "Không tìm thấy giao dịch.",
      });
    }

    // Bước 4: Thông báo xóa thành công
    res.json({
      message: "Đã xóa giao dịch.",
    });
  } catch (err) {
    console.log("Lỗi xóa giao dịch:", err);

    res.status(500).json({
      message: "Lỗi máy chủ nội bộ.",
    });
  }
}

// ===== GẮN CÁC ĐƯỜNG DẪN API =====

// Kiểm tra kết nối
app.get("/api/health", kiemTraKetNoi);

// Nhóm tài khoản
app.post("/api/auth/register", dangKy);
app.post("/api/auth/login", dangNhap);
app.post("/api/auth/logout", dangXuat);

// Nhóm dữ liệu cần đăng nhập
app.get("/api/categories", kiemTraDangNhap, layDanhMuc);
app.get("/api/dashboard", kiemTraDangNhap, layDashboard);
app.get("/api/transactions", kiemTraDangNhap, layDanhSachGiaoDich);
app.post("/api/transactions", kiemTraDangNhap, themGiaoDich);
app.put("/api/transactions/:id", kiemTraDangNhap, suaGiaoDich);
app.delete("/api/transactions/:id", kiemTraDangNhap, xoaGiaoDich);

// ===== KHỞI CHẠY SERVER =====
app.listen(PORT, function () {
  console.log("Backend đang chạy tại http://localhost:" + PORT);
});
