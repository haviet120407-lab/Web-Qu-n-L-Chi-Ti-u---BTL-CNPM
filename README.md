# Web Quản lý chi tiêu cá nhân (MVP) — Nhóm 06

**Học phần:** Công nghệ phần mềm  
**Trường:** Đại học Thăng Long  
**Lớp:** 261CSE153105

## Thành viên

| Thành viên | MSSV | Phụ trách chính |
|---|---|---|
| Đinh Hà Việt | A53790 | Scrum Master / BA / QA; phân tích yêu cầu, Jira, Prototype, Test Case và Bug List |
| Nguyễn Thị Xuân | A53736 | Cơ sở dữ liệu SQL Server và Backend Node.js/Express |
| Nguyễn Duy Anh | A53777 | Frontend HTML/CSS/JavaScript và tích hợp API |

## Liên kết và sản phẩm

- [Jira Scrum Board](https://xuannguyen2007vp.atlassian.net/jira/software/projects/QLCT/boards/3)
- [GitHub Repository](https://github.com/haviet120407-lab/Web-Qu-n-L-Chi-Ti-u---BTL-CNPM)
- Web Prototype Antigravity: [prototype/prototype.html](prototype/prototype.html)
- Ảnh minh họa Prototype: [prototype/screenshots/](prototype/screenshots/)
- Bộ Test Case: [testing/TestCase_QLCT_Nhom06_TV1.xlsx](testing/TestCase_QLCT_Nhom06_TV1.xlsx)
- Danh sách phát hiện kiểm thử: [testing/BugList_QLCT_Nhom06.md](testing/BugList_QLCT_Nhom06.md)
- Báo cáo phân tích và kiểm thử: [docs/TV1_PhanTich_KiemThu.md](docs/TV1_PhanTich_KiemThu.md)

Nhóm sử dụng Prototype HTML được xây dựng bằng Antigravity thay cho Figma trực tuyến. Prototype minh họa sáu màn hình và không được xem là bằng chứng toàn bộ chức năng API đã kiểm thử E2E.

## Phạm vi MVP

Ứng dụng hướng tới hỗ trợ người dùng quản lý thu/chi cá nhân, xem số dư và tra cứu giao dịch theo thời gian.

Các chức năng chính gồm:
- Đăng ký, đăng nhập và đăng xuất.
- Dashboard tổng thu, tổng chi, số dư và giao dịch gần nhất.
- Thêm, sửa, xóa giao dịch thu/chi.
- Quản lý danh mục gắn với giao dịch.
- Tìm kiếm và lọc giao dịch theo các tiêu chí được hỗ trợ.

## Kiến trúc và công nghệ

- **Frontend:** HTML, CSS, JavaScript.
- **Backend:** Node.js, Express, REST API.
- **Database:** Microsoft SQL Server.
- **Xác thực:** bcrypt và JWT.

Kiến trúc tổng thể: Frontend ↔ Backend REST API ↔ SQL Server.

## Cài đặt và chạy

### 1. Cơ sở dữ liệu
Sử dụng script SQL trong thư mục database/ để tạo cơ sở dữ liệu và dữ liệu mẫu theo tài liệu triển khai của nhóm.

### 2. Backend
Mở Terminal tại thư mục backend/, cài đặt các gói phụ thuộc bằng npm install, tạo tệp cấu hình môi trường riêng dựa trên .env.example và điền thông tin kết nối SQL Server của máy chạy. Khởi động API theo script được khai báo trong backend/package.json.

**Không commit tệp .env, mật khẩu, JWT secret hoặc thông tin xác thực thật lên repository.**

### 3. Frontend
Mở thư mục frontend/ bằng máy chủ tĩnh (ví dụ Live Server). Kiểm tra biến API_BASE trong frontend/js/api.js để bảo đảm trỏ tới địa chỉ Backend đang chạy.

## Kiểm thử

Bộ kiểm thử gồm 24 Test Case và danh sách phát hiện được lưu trong thư mục testing/. Trạng thái Code Audit, kiểm thử E2E và đo hiệu năng được phân biệt riêng; chỉ ghi nhận Passed khi có kết quả chạy và bằng chứng phù hợp.
