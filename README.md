# Quản lý chi tiêu cá nhân

## Liên kết nhóm
- Demo Web
- Jira: https://xuannguyen2007vp.atlassian.net/jira/software/projects/QLCT/boards/3?sprintStarted=true&filter=&groupBy=none&sprint=
- Test Case: https://docs.google.com/spreadsheets/d/1dxaiHfyZagqETZj5PwH6G0xri_9TElarqUJ640C1J9w/edit?gid=460002560#gid=460002560

## Hướng dẫn cài đặt & chạy
1. **SQL Server:** Chạy file `.sql` do TV2 cung cấp để tạo database và bảng.
2. **Backend:** Cài thư viện, cấu hình chuỗi kết nối database rồi khởi chạy API.
3. **Frontend:** Mở `frontend/index.html` bằng Live Server trong VS Code. Nếu đổi cổng Backend thì sửa biến `API_BASE` trong `frontend/js/api.js`.

## Báo cáo triển khai
- Kiến trúc: Frontend (HTML/CSS/JS) <-> Backend API <-> SQL Server.
- Chức năng chính: Đăng ký/Đăng nhập, Dashboard tổng quan, CRUD giao dịch, lọc & thống kê cơ bản.
- Hạn chế & Hướng phát triển: Chưa có phân trang và biểu đồ nâng cao; dự kiến bổ sung xuất CSV và chuẩn hóa mã lỗi API.
