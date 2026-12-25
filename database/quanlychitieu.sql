-- =========================================================
-- DỰ ÁN : QUẢN LÝ CHI TIÊU CÁ NHÂN (MVP - BTL CNPM)
-- FILE  : database/quanlychitieu.sql
-- MÔ TẢ : Tạo CSDL QuanLyChiTieu (3 bảng & 28 giao dịch mẫu)
-- =========================================================

-- =========================================================
-- BƯỚC 1: Tạo Database (an toàn khi chạy lại nhiều lần)
-- =========================================================
IF DB_ID(N'QuanLyChiTieu') IS NULL
    CREATE DATABASE QuanLyChiTieu;
GO

-- =========================================================
-- BƯỚC 2: Chọn Database & xóa bảng cũ theo thứ tự con -> cha
-- (Giúp chạy lại script sạch dữ liệu, reset IDENTITY về 1)
-- =========================================================
USE QuanLyChiTieu;
GO

DROP TABLE IF EXISTS GiaoDich;
DROP TABLE IF EXISTS DanhMuc;
DROP TABLE IF EXISTS NguoiDung;
GO

-- =========================================================
-- BƯỚC 3: Tạo 3 bảng chính
-- =========================================================
CREATE TABLE NguoiDung (
    MaNguoiDung INT IDENTITY(1,1) PRIMARY KEY,
    HoTen NVARCHAR(100) NOT NULL,
    Email VARCHAR(150) NOT NULL UNIQUE,
    MatKhauMaHoa VARCHAR(255) NOT NULL,
    SoLanDangNhapSai INT NOT NULL DEFAULT 0, -- Đếm sai liên tiếp
    ThoiGianMoKhoa DATETIME2 NULL,           -- Khóa tạm sau 5 lần sai
    NgayTao DATETIME2 NOT NULL DEFAULT GETDATE(),

    CONSTRAINT CK_NguoiDung_SoLanSai
        CHECK (SoLanDangNhapSai >= 0)
);
GO

CREATE TABLE DanhMuc (
    MaDanhMuc INT IDENTITY(1,1) PRIMARY KEY,
    MaNguoiDung INT NOT NULL,
    TenDanhMuc NVARCHAR(100) NOT NULL,
    LoaiDanhMuc VARCHAR(10) NOT NULL,
    NgayTao DATETIME2 NOT NULL DEFAULT GETDATE(),

    CONSTRAINT FK_DanhMuc_NguoiDung
        FOREIGN KEY (MaNguoiDung) REFERENCES NguoiDung(MaNguoiDung),

    CONSTRAINT CK_DanhMuc_Loai
        CHECK (LoaiDanhMuc IN ('Income', 'Expense')),

    CONSTRAINT UQ_DanhMuc_NguoiDung_Ten_Loai
        UNIQUE (MaNguoiDung, TenDanhMuc, LoaiDanhMuc)
);
GO

CREATE TABLE GiaoDich (
    MaGiaoDich INT IDENTITY(1,1) PRIMARY KEY,
    MaNguoiDung INT NOT NULL,
    MaDanhMuc INT NOT NULL,
    SoTien DECIMAL(18,2) NOT NULL,
    MoTa NVARCHAR(255),
    NgayGiaoDich DATE NOT NULL,
    NgayTao DATETIME2 NOT NULL DEFAULT GETDATE(),

    CONSTRAINT FK_GiaoDich_NguoiDung
        FOREIGN KEY (MaNguoiDung) REFERENCES NguoiDung(MaNguoiDung),

    CONSTRAINT FK_GiaoDich_DanhMuc
        FOREIGN KEY (MaDanhMuc) REFERENCES DanhMuc(MaDanhMuc),

    CONSTRAINT CK_GiaoDich_SoTien
        CHECK (SoTien > 0)
);
GO

-- =========================================================
-- BƯỚC 4: Chèn dữ liệu mẫu (2 user, 10 danh mục, 28 giao dịch)
-- Ghi chú: Hai tài khoản mẫu trong quanlychitieu.sql chỉ phục vụ
-- kiểm thử truy vấn trên SSMS. Khi chạy web thật, người dùng tạo
-- tài khoản mới qua chức năng Đăng ký; mật khẩu được mã hóa bằng bcrypt.
-- =========================================================
INSERT INTO NguoiDung (HoTen, Email, MatKhauMaHoa)
VALUES
    (N'Nguyễn Minh Anh', 'minhanh@example.com', 'demo_bcrypt_placeholder_user1'),
    (N'Trần Quốc Bảo',   'quocbao@example.com', 'demo_bcrypt_placeholder_user2');

INSERT INTO DanhMuc (MaNguoiDung, TenDanhMuc, LoaiDanhMuc)
VALUES
    (1, N'Lương',              'Income'),  -- MaDanhMuc = 1
    (1, N'Thưởng & Làm thêm',  'Income'),  -- MaDanhMuc = 2
    (1, N'Ăn uống',            'Expense'), -- MaDanhMuc = 3
    (1, N'Di chuyển',          'Expense'), -- MaDanhMuc = 4
    (1, N'Nhà ở & Điện nước',  'Expense'), -- MaDanhMuc = 5
    (1, N'Mua sắm & Giải trí', 'Expense'), -- MaDanhMuc = 6
    (1, N'Học tập',            'Expense'), -- MaDanhMuc = 7
    (2, N'Lương',              'Income'),  -- MaDanhMuc = 8
    (2, N'Ăn uống',            'Expense'), -- MaDanhMuc = 9
    (2, N'Di chuyển',          'Expense'); -- MaDanhMuc = 10

INSERT INTO GiaoDich (MaNguoiDung, MaDanhMuc, SoTien, MoTa, NgayGiaoDich)
VALUES
    -- User 1 - Tháng 10/2026 (Thu: 10.000.000 | Chi: 5.010.000 | Dư: 4.990.000)
    (1, 1, 10000000, N'Lương tháng 10',                   '2026-10-01'),
    (1, 5,  3200000, N'Tiền thuê phòng và điện nước T10', '2026-10-03'),
    (1, 3,   450000, N'Đi siêu thị tuần 1',               '2026-10-06'),
    (1, 4,   120000, N'Đổ xăng xe máy',                   '2026-10-08'),
    (1, 3,   280000, N'Cơm trưa và cà phê tuần 2',        '2026-10-14'),
    (1, 7,   350000, N'Mua giáo trình CNPM',              '2026-10-18'),
    (1, 6,   420000, N'Xem phim và mua sắm',              '2026-10-22'),
    (1, 3,   190000, N'Ăn tối cùng bạn bè',               '2026-10-27'),

    -- User 1 - Tháng 11/2026 (Thu: 12.000.000 | Chi: 5.210.000 | Dư: 6.790.000)
    (1, 1, 10500000, N'Lương tháng 11',                   '2026-11-01'),
    (1, 2,  1500000, N'Thưởng làm thêm dự án',            '2026-11-12'),
    (1, 5,  3350000, N'Tiền thuê phòng và điện nước T11', '2026-11-03'),
    (1, 3,   520000, N'Đi siêu thị và nấu ăn',            '2026-11-07'),
    (1, 4,   150000, N'Đổ xăng và gửi xe tháng',          '2026-11-10'),
    (1, 6,   680000, N'Mua quần áo mùa đông',             '2026-11-15'),
    (1, 3,   310000, N'Liên hoan nhóm học tập',           '2026-11-20'),
    (1, 7,   200000, N'Đăng ký khóa học online',          '2026-11-25'),

    -- User 1 - Tháng 12/2026 (Thu: 12.000.000 | Chi: 4.585.000 | Dư: 7.415.000)
    (1, 1, 12000000, N'Lương tháng 12',                   '2026-12-01'),
    (1, 5,  3500000, N'Tiền thuê phòng và điện nước T12', '2026-12-03'),
    (1, 3,    45000, N'Cơm trưa văn phòng',               '2026-12-05'),
    (1, 3,   380000, N'Đi siêu thị tuần 1',               '2026-12-08'),
    (1, 4,   120000, N'Đổ xăng xe máy',                   '2026-12-10'),
    (1, 3,   420000, N'Ăn lẩu cùng nhóm BTL',             '2026-12-12'),
    (1, 4,    65000, N'Grab đi học',                      '2026-12-15'),
    (1, 3,    55000, N'Cà phê làm báo cáo',               '2026-12-17'),

    -- User 2 - 4 dòng để test phân tách dữ liệu giữa 2 tài khoản
    (2, 8,  8000000, N'Lương tháng 11',                   '2026-11-05'),
    (2, 9,   220000, N'Ăn tối cuối tuần',                 '2026-11-18'),
    (2, 8,  8500000, N'Lương tháng 12',                   '2026-12-02'),
    (2, 10,  150000, N'Đổ xăng và rửa xe',                '2026-12-11');
GO

-- =========================================================
-- BƯỚC 5: Kiểm tra nhanh số lượng dòng & dữ liệu mẫu
-- (Kỳ vọng: NguoiDung = 2 | DanhMuc = 10 | GiaoDich = 28)
-- =========================================================
SELECT N'NguoiDung' AS TenBang, COUNT(*) AS SoDong FROM NguoiDung
UNION ALL
SELECT N'DanhMuc', COUNT(*) FROM DanhMuc
UNION ALL
SELECT N'GiaoDich', COUNT(*) FROM GiaoDich;

-- Chỉ chọn cột cần xem, không hiển thị MatKhauMaHoa
SELECT MaNguoiDung, HoTen, Email, SoLanDangNhapSai, ThoiGianMoKhoa, NgayTao
FROM NguoiDung;

SELECT * FROM DanhMuc;
SELECT * FROM GiaoDich;