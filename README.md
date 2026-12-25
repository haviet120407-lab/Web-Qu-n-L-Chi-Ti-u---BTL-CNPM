# Web Quản lý chi tiêu cá nhân (MVP) — Nhóm 06

**Học phần:** Công nghệ phần mềm  
**Trường:** Đại học Thăng Long  
**Lớp:** 261CSE153105

## Thành viên và phân công

| Thành viên | MSSV | Phụ trách chính | Tỷ lệ đóng góp ước tính |
|---|---|---|---:|
| Đinh Hà Việt | A53790 | Scrum Master / BA / QA; phân tích yêu cầu, User Story, Acceptance Criteria, Prototype Antigravity, Test Case, Bug List, báo cáo và hồ sơ kiểm thử | **32%** |
| Nguyễn Thị Xuân | A53736 | Developer DB/Backend; ERD, SQL Server, dữ liệu mẫu, truy vấn Q1–Q10, Backend Node.js/Express; khởi tạo dự án và Jira Scrum Board | **35%** |
| Nguyễn Duy Anh | A53777 | Developer Frontend/Git; HTML/CSS/JavaScript, tích hợp API, quản lý nhánh và Pull Request, README và phối hợp tích hợp | **33%** |
| **Tổng** |  |  | **100%** |

Tỷ lệ là ước tính sau khi điều chỉnh phân công: Nguyễn Thị Xuân đảm nhiệm khởi tạo dự án và Jira Scrum Board thay cho phần việc Jira ban đầu dự kiến giao cho Đinh Hà Việt. Việt tập trung vào phân tích yêu cầu, Prototype và kiểm thử. Nhóm cần thống nhất xác nhận tỷ lệ cuối cùng trước khi ký báo cáo.

## Liên kết và sản phẩm

- [Jira Scrum Board](https://xuannguyen2007vp.atlassian.net/jira/software/projects/QLCT/boards/3)
- [GitHub Repository](https://github.com/haviet120407-lab/Web-Qu-n-L-Chi-Ti-u---BTL-CNPM)
- Web Prototype Antigravity: [prototype/prototype.html](prototype/prototype.html)
- Ảnh minh họa Prototype: [prototype/screenshots/](prototype/screenshots/)
- Bộ Test Case: [testing/TestCase_QLCT_Nhom06_TV1.xlsx](testing/TestCase_QLCT_Nhom06_TV1.xlsx)
- Danh sách phát hiện kiểm thử: [testing/BugList_QLCT_Nhom06.md](testing/BugList_QLCT_Nhom06.md)
- Báo cáo phân tích và kiểm thử: [docs/TV1_PhanTich_KiemThu.md](docs/TV1_PhanTich_KiemThu.md)

Nhóm sử dụng Prototype HTML được xây dựng bằng Antigravity thay cho Figma trực tuyến. Prototype có sáu màn hình minh họa và không được xem là bằng chứng toàn bộ chức năng API đã kiểm thử E2E.

## Phạm vi MVP

Ứng dụng hướng tới hỗ trợ người dùng quản lý thu/chi cá nhân, xem số dư và tra cứu giao dịch theo thời gian.

Các chức năng chính:
- Đăng ký, đăng nhập và đăng xuất.
- Dashboard tổng thu, tổng chi, số dư và giao dịch gần nhất.
- Thêm, sửa, xóa giao dịch thu/chi.
- Danh mục thu/chi gắn với giao dịch.
- Tìm kiếm và lọc giao dịch theo các tiêu chí được hỗ trợ.

## Kiến trúc và công nghệ

- **Frontend:** HTML, CSS, JavaScript.
- **Backend:** Node.js, Express, REST API.
- **Database:** Microsoft SQL Server.
- **Xác thực:** bcrypt và JWT.

Kiến trúc tổng thể: Frontend ↔ Backend REST API ↔ SQL Server.

## Cài đặt và chạy

### 1. Cơ sở dữ liệu
Sử dụng script SQL trong thư mục `database/` để tạo cơ sở dữ liệu và dữ liệu mẫu theo tài liệu triển khai của nhóm.

### 2. Backend
Trong thư mục `backend/`, chạy `npm install`, tạo tệp cấu hình môi trường riêng từ `.env.example` và điền thông tin SQL Server của máy chạy. Khởi động API bằng script được khai báo trong `backend/package.json`.

**Không commit tệp `.env`, mật khẩu, JWT secret hoặc thông tin xác thực thật lên repository.**

### 3. Frontend
Mở thư mục `frontend/` bằng máy chủ tĩnh (ví dụ Live Server). Kiểm tra biến `API_BASE` trong `frontend/js/api.js` để bảo đảm trỏ tới Backend đang chạy.

## Kiểm thử

Workbook hiện có 24 Test Case: 6 đạt ở mức Code Audit, 4 đạt một phần, 3 không đạt, 9 chờ chạy lại E2E và 2 chờ đo hiệu năng. Code Audit không được xem là kiểm thử E2E. Chỉ cập nhật Passed khi có kết quả chạy và bằng chứng phù hợp.
