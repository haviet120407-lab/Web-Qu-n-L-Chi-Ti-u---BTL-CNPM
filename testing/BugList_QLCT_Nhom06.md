# Danh sách lỗi và phát hiện kiểm thử

**Dự án:** Web Quản lý chi tiêu cá nhân (MVP) — Nhóm 06  
**Phạm vi:** Rà soát mã nguồn, đối chiếu giao diện/API và kiểm tra minh chứng.

> BUG-01, BUG-02, BUG-04, BUG-05 và BUG-06 là mã tham chiếu nội bộ của hồ sơ kiểm thử, không phải Jira issue key. Trạng thái Đã sửa ở mức mã nguồn vẫn cần retest trên môi trường tích hợp.

| Mã | Test Case / phạm vi | Mô tả phát hiện | Mức độ | Phụ trách theo phân công | Trạng thái |
|---|---|---|---|---|---|
| BUG-01 | TC-11 | Dashboard đọc categoryName trong khi API trả trường category, khiến tên danh mục không hiển thị | Trung bình | Nguyễn Duy Anh (A53777) | Đã sửa trong main; chờ chạy lại trên trình duyệt |
| BUG-02 | TC-06, TC-07 | Cần xác nhận thông báo đăng nhập sai và email không tồn tại sau khi API trả HTTP 401 | Trung bình | Nguyễn Duy Anh (A53777) | Chờ kiểm thử tích hợp |
| BUG-04 | TC-19, TC-22 | Ứng dụng chính chưa có đầy đủ CRUD danh mục riêng và giao diện lọc theo khoảng ngày | Trung bình | Nguyễn Thị Xuân + Nguyễn Duy Anh | Chưa hoàn thiện |
| BUG-05 | TC-03, TC-09, TC-16, TC-18 | Cần kiểm tra dữ liệu ghi chú đặc biệt, sửa giao dịch, đăng xuất và hiển thị nội dung động trên giao diện | Trung bình | Nguyễn Duy Anh (A53777) | Đã bổ sung escape dữ liệu ở Dashboard/Giao dịch; chờ kiểm thử tích hợp |
| BUG-06 | Minh chứng SQL Q6 | Ảnh kết quả truy vấn Q6 trong báo cáo chưa thể hiện đầy đủ dữ liệu tháng 12/2026 | Thấp | Nguyễn Thị Xuân (A53736) | Cần thay ảnh minh chứng; đây là lỗi tài liệu, không phải lỗi chức năng |

## Quy trình xác nhận trạng thái

Một phát hiện chỉ được chuyển sang **Đã sửa** khi có thay đổi mã nguồn/tài liệu tương ứng và kết quả kiểm tra lại đạt yêu cầu. Với các lỗi liên quan đến bảo mật, cần xác nhận việc thay placeholder, rà soát lịch sử repository và thay mới bí mật có khả năng đã bị lộ.
