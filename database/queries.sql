-- =========================================================
-- DỰ ÁN : QUẢN LÝ CHI TIÊU CÁ NHÂN (MVP - BTL CNPM)
-- FILE  : database/queries.sql
-- MÔ TẢ : Bộ truy vấn Q1–Q10 (JOIN, Thống kê, CRUD, Tìm kiếm)
--
-- THỨ TỰ CHẠY CHỤP MINH CHỨNG (trên dữ liệu sạch 28 dòng):
--   1. Chạy database/quanlychitieu.sql để reset dữ liệu mẫu
--   2. Bôi đen chạy Q5 -> chụp Ảnh 2 (cả code lẫn kết quả)
--   3. Bôi đen chạy Q6 -> chụp Ảnh 3 (cả code lẫn kết quả)
--   4. Bôi đen chạy Q7 & Q8 -> chụp Ảnh 4 (cả code lẫn kết quả)
--   5. Bôi đen chạy Q10 để xóa dòng kiểm thử
-- (Hoặc bấm F5 chạy cả file một lượt: Q10 tự dọn dòng Q7 vừa thêm)
-- =========================================================

USE QuanLyChiTieu;
GO

-- =========================================================
-- Q1: HIỂN THỊ TOÀN BỘ GIAO DỊCH
-- Kết hợp thông tin từ 3 bảng, mới nhất lên đầu
-- =========================================================
SELECT
    G.MaGiaoDich,
    N.HoTen,
    D.TenDanhMuc,
    D.LoaiDanhMuc,
    G.SoTien,
    G.MoTa,
    G.NgayGiaoDich
FROM GiaoDich G
JOIN NguoiDung N
    ON G.MaNguoiDung = N.MaNguoiDung
JOIN DanhMuc D
    ON G.MaDanhMuc = D.MaDanhMuc
ORDER BY
    G.NgayGiaoDich DESC,
    G.MaGiaoDich DESC;


-- =========================================================
-- Q2: TÌM GIAO DỊCH THEO NGƯỜI DÙNG VÀ THỜI GIAN
-- User 1 trong tháng 10/2026
-- =========================================================
SELECT
    G.MaGiaoDich,
    N.HoTen,
    D.TenDanhMuc,
    D.LoaiDanhMuc,
    G.SoTien,
    G.MoTa,
    G.NgayGiaoDich
FROM GiaoDich G
JOIN NguoiDung N
    ON G.MaNguoiDung = N.MaNguoiDung
JOIN DanhMuc D
    ON G.MaDanhMuc = D.MaDanhMuc
WHERE G.MaNguoiDung = 1
    AND G.NgayGiaoDich BETWEEN '2026-10-01' AND '2026-10-31'
ORDER BY
    G.NgayGiaoDich DESC,
    G.MaGiaoDich DESC;


-- =========================================================
-- Q3: THỐNG KÊ TỔNG THU VÀ TỔNG CHI CỦA TỪNG NGƯỜI DÙNG
-- Bao gồm cả người dùng chưa có giao dịch
-- =========================================================
SELECT
    N.MaNguoiDung,
    N.HoTen,
    ISNULL(SUM(
        CASE
            WHEN D.LoaiDanhMuc = 'Income'
            THEN G.SoTien
            ELSE 0
        END
    ), 0) AS TongThu,
    ISNULL(SUM(
        CASE
            WHEN D.LoaiDanhMuc = 'Expense'
            THEN G.SoTien
            ELSE 0
        END
    ), 0) AS TongChi
FROM NguoiDung N
LEFT JOIN GiaoDich G
    ON N.MaNguoiDung = G.MaNguoiDung
LEFT JOIN DanhMuc D
    ON G.MaDanhMuc = D.MaDanhMuc
GROUP BY
    N.MaNguoiDung,
    N.HoTen
ORDER BY N.MaNguoiDung;


-- =========================================================
-- Q4: THỐNG KÊ TỔNG THU VÀ TỔNG CHI THEO TỪNG THÁNG
-- Tính cho tất cả người dùng
-- =========================================================
SELECT
    YEAR(G.NgayGiaoDich) AS Nam,
    MONTH(G.NgayGiaoDich) AS Thang,
    SUM(
        CASE
            WHEN D.LoaiDanhMuc = 'Income'
            THEN G.SoTien
            ELSE 0
        END
    ) AS TongThu,
    SUM(
        CASE
            WHEN D.LoaiDanhMuc = 'Expense'
            THEN G.SoTien
            ELSE 0
        END
    ) AS TongChi
FROM GiaoDich G
JOIN DanhMuc D
    ON G.MaDanhMuc = D.MaDanhMuc
GROUP BY
    YEAR(G.NgayGiaoDich),
    MONTH(G.NgayGiaoDich)
ORDER BY
    Nam,
    Thang;


-- =========================================================
-- Q5: THỐNG KÊ CHI TIÊU THEO TỪNG DANH MỤC [ẢNH 2]
-- User 1 trong tháng 12/2026
-- =========================================================
SELECT
    D.TenDanhMuc,
    COUNT(G.MaGiaoDich) AS SoGiaoDich,
    SUM(G.SoTien) AS TongChi
FROM GiaoDich G
JOIN DanhMuc D
    ON G.MaDanhMuc = D.MaDanhMuc
WHERE G.MaNguoiDung = 1
    AND D.LoaiDanhMuc = 'Expense'
    AND G.NgayGiaoDich >= '2026-12-01'
    AND G.NgayGiaoDich < '2027-01-01'
GROUP BY
    D.TenDanhMuc
ORDER BY TongChi DESC;


-- =========================================================
-- Q6: THỐNG KÊ TỔNG THU, TỔNG CHI VÀ SỐ DƯ THEO THÁNG [ẢNH 3]
-- User 1 trong 3 tháng (10–12/2026)
-- =========================================================
SELECT
    CONVERT(CHAR(7), G.NgayGiaoDich, 120) AS Thang,
    SUM(
        CASE
            WHEN D.LoaiDanhMuc = 'Income'
            THEN G.SoTien
            ELSE 0
        END
    ) AS TongThu,
    SUM(
        CASE
            WHEN D.LoaiDanhMuc = 'Expense'
            THEN G.SoTien
            ELSE 0
        END
    ) AS TongChi,
    SUM(
        CASE
            WHEN D.LoaiDanhMuc = 'Income'
            THEN G.SoTien
            WHEN D.LoaiDanhMuc = 'Expense'
            THEN -G.SoTien
            ELSE 0
        END
    ) AS SoDu
FROM GiaoDich G
JOIN DanhMuc D
    ON G.MaDanhMuc = D.MaDanhMuc
WHERE G.MaNguoiDung = 1
GROUP BY
    CONVERT(CHAR(7), G.NgayGiaoDich, 120)
ORDER BY Thang ASC;


-- =========================================================
-- Q7: THÊM MỘT GIAO DỊCH MỚI [ẢNH 4 - PHẦN 1]
-- (Nhớ chạy Q10 sau khi chụp xong để dọn dữ liệu kiểm thử)
-- =========================================================
INSERT INTO GiaoDich
    (MaNguoiDung, MaDanhMuc, SoTien, MoTa, NgayGiaoDich)
VALUES
    (1, 3, 50000, N'Giao dịch kiểm thử', '2026-12-20');

-- Kiểm tra giao dịch vừa thêm
SELECT *
FROM GiaoDich
WHERE MaNguoiDung = 1
    AND MoTa = N'Giao dịch kiểm thử';


-- =========================================================
-- Q8: TÌM KIẾM GIAO DỊCH THEO TỪ KHÓA [ẢNH 4 - PHẦN 2]
-- Tìm giao dịch của User 1 có mô tả chứa từ "xăng" (kỳ vọng: 3 dòng)
-- =========================================================
SELECT
    G.MaGiaoDich,
    G.MaNguoiDung,
    G.SoTien,
    G.MoTa,
    G.NgayGiaoDich
FROM GiaoDich G
WHERE G.MaNguoiDung = 1
    AND G.MoTa LIKE N'%xăng%';


-- =========================================================
-- Q9: CẬP NHẬT THÔNG TIN GIAO DỊCH
-- Lưu ý: Trên Backend API thật bắt buộc lọc theo MaGiaoDich + MaNguoiDung
-- =========================================================
UPDATE GiaoDich
SET SoTien = 60000
WHERE MaNguoiDung = 1
    AND MoTa = N'Giao dịch kiểm thử';

-- Kiểm tra sau khi cập nhật
SELECT *
FROM GiaoDich
WHERE MaNguoiDung = 1
    AND MoTa = N'Giao dịch kiểm thử';


-- =========================================================
-- Q10: XÓA GIAO DỊCH KIỂM THỬ (Dọn sạch dòng Q7 vừa thêm)
-- Lưu ý: Trên Backend API thật bắt buộc lọc theo MaGiaoDich + MaNguoiDung
-- =========================================================
DELETE FROM GiaoDich
WHERE MaNguoiDung = 1
    AND MoTa = N'Giao dịch kiểm thử';

-- Kiểm tra sau khi xóa (kỳ vọng: 0 dòng)
SELECT *
FROM GiaoDich
WHERE MaNguoiDung = 1
    AND MoTa = N'Giao dịch kiểm thử';