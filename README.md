# Web Quản lý chi tiêu cá nhân (MVP) — Nhóm 06

**Học phần:** Công nghệ phần mềm  
**Trường:** Đại học Thăng Long  
**Lớp:** 261CSE153105

## Thành viên và phân công

| Thành viên | MSSV | Phụ trách chính | Tỷ lệ đóng góp ước tính |
|---|---|---|---:|
| Đinh Hà Việt (TV1) | A53790 | Phân tích yêu cầu, User Story, Acceptance Criteria, Prototype Antigravity, Test Case, Bug List, báo cáo và hồ sơ kiểm thử | **32%** |
| Nguyễn Thị Xuân (TV2) | A53736 | CSDL/Backend, ERD, SQL Server, dữ liệu mẫu, truy vấn Q1–Q10, khởi tạo dự án và Jira Scrum Board | **35%** |
| Nguyễn Duy Anh (TV3) | A53777 | Frontend, tích hợp API, quản lý nhánh/Pull Request và phối hợp tích hợp | **33%** |
| **Tổng** |  |  | **100%** |

Tỷ lệ trên là ước tính theo khối lượng công việc đã phân chia và điều chỉnh; cả ba thành viên cần xác nhận trước khi ký báo cáo.

## Liên kết và sản phẩm

- [Jira Scrum Board](https://xuannguyen2007vp.atlassian.net/jira/software/projects/QLCT/boards/3)
- [GitHub Repository](https://github.com/haviet120407-lab/Web-Qu-n-L-Chi-Ti-u---BTL-CNPM)
- [Test Case trực tuyến của nhóm](https://docs.google.com/spreadsheets/d/1HAe8qgSosndiAVmyCSjylN1BBeKLlZxgY8ToIG0ukgI/edit?usp=sharing)
- [Bộ Test Case đính kèm repository](testing/TestCase_QLCT_Nhom06_TV1.xlsx)
- [Prototype Antigravity (HTML)](prototype/prototype.html)
- [Ảnh minh họa Prototype](prototype/screenshots/)
- [Danh sách phát hiện kiểm thử](testing/BugList_QLCT_Nhom06.md)
- [Phân tích yêu cầu và hồ sơ kiểm thử TV1](docs/TV1_PhanTich_KiemThu.md)

Nhóm sử dụng Prototype HTML được xây dựng bằng Antigravity thay cho Figma trực tuyến. Prototype gồm sáu màn hình minh họa, không thay thế bằng chứng kiểm thử API/E2E.

## Phạm vi MVP

Ứng dụng hỗ trợ quản lý thu/chi cá nhân, theo dõi số dư và tra cứu giao dịch.

Các chức năng chính:
- Đăng ký, đăng nhập và đăng xuất.
- Dashboard tổng thu, tổng chi, số dư và giao dịch gần nhất.
- Thêm, sửa, xóa giao dịch thu/chi.
- Danh mục thu/chi gắn với giao dịch.
- Tìm kiếm, lọc và thống kê theo các tiêu chí được triển khai.

## Kiến trúc và công nghệ

- **Frontend:** HTML, CSS, JavaScript.
- **Backend:** Node.js, Express, REST API.
- **Database:** Microsoft SQL Server.
- **Xác thực:** bcrypt và JWT.

Kiến trúc tổng thể: Frontend ↔ Backend REST API ↔ SQL Server.

## Cài đặt và chạy

### 1. Cơ sở dữ liệu
Mở SQL Server Management Studio và chạy script `database/quanlychitieu.sql` để tạo cơ sở dữ liệu, bảng và dữ liệu mẫu. Lưu ý: script khởi tạo sẽ xóa và tạo lại các bảng hiện có trong database `QuanLyChiTieu`; chỉ chạy trên môi trường dữ liệu thử nghiệm.

### 2. Backend
Mở Terminal tại thư mục `backend/`, chạy `npm install`. Tạo tệp `.env` riêng dựa trên `.env.example`, sau đó điền thông tin kết nối SQL Server và JWT secret của môi trường chạy. Khởi động bằng script được khai báo trong `backend/package.json`.

**Không commit tệp `.env`, mật khẩu, JWT secret hoặc thông tin xác thực thật lên repository.**

### 3. Frontend
Mở thư mục `frontend/` bằng máy chủ tĩnh (ví dụ Live Server trong VS Code). Kiểm tra `API_BASE` trong `frontend/js/api.js` để bảo đảm trỏ tới Backend đang chạy.

### 4. Xem Prototype
Mở trực tiếp tệp [`prototype/prototype.html`](prototype/prototype.html) trên trình duyệt hoặc tải repository về máy rồi mở tệp này. Đây là bản mô phỏng giao diện, không phải bản triển khai đầy đủ kết nối API.

## Kiểm thử

Workbook hiện có 24 Test Case. Xem [Biên bản rà soát và kiểm thử tích hợp](testing/BienBan_RaSoat_KiemThu.md) để biết các chỉnh sửa, ma trận retest và những trường hợp chưa thể xác nhận E2E. Code Audit không được xem là kiểm thử E2E; chỉ ghi nhận Passed khi đã thực thi trên môi trường phù hợp và có kết quả/bằng chứng tương ứng.
