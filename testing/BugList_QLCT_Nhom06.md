# Danh sách lỗi và phát hiện kiểm thử

**Dự án:** Web Quản lý chi tiêu cá nhân (MVP) — Nhóm 06  
**Phạm vi:** Rà soát mã nguồn, đối chiếu giao diện/API và kiểm tra minh chứng.

> BUG-01…BUG-06 là mã tham chiếu nội bộ của hồ sơ kiểm thử, không phải Jira issue key. Trạng thái dưới đây phản ánh kết quả rà soát mã nguồn và tài liệu; chỉ chuyển sang Đã sửa sau khi có kết quả retest.

| Mã | Test Case / phạm vi | Mô tả phát hiện | Mức độ | Phụ trách theo phân công | Trạng thái |
|---|---|---|---|---|---|
| BUG-01 | TC-11 | Dashboard đọc categoryName trong khi API trả trường category, khiến tên danh mục có thể không hiển thị | Cao | Nguyễn Duy Anh (A53777) | Cần sửa và retest |
| BUG-02 | TC-06, TC-07 | Luồng xử lý HTTP 401 từng có nguy cơ tự chuyển hướng trước khi hiển thị lỗi đăng nhập. Trong mã nguồn hiện tại, endpoint xác thực đã được loại trừ khỏi nhánh tự chuyển hướng | Cao | Nguyễn Duy Anh (A53777) | Chờ chạy lại TC-06/07; chưa xác nhận E2E |
| BUG-03 | Cấu hình bảo mật | backend/.env.example trên nhánh main có giá trị cấu hình không phải placeholder rõ ràng tại các trường nhạy cảm | Nghiêm trọng | Nguyễn Thị Xuân (A53736) | Chặn phát hành: thay bằng placeholder, rà soát lịch sử Git và xoay vòng bí mật nếu là thông tin thật |
| BUG-04 | TC-19, TC-22 | Ứng dụng chính chưa có đầy đủ CRUD danh mục riêng và giao diện lọc theo khoảng ngày | Trung bình | Nguyễn Thị Xuân + Nguyễn Duy Anh | Chưa hoàn thiện |
| BUG-05 | TC-03, TC-09, TC-16, TC-18 | Còn rủi ro khi xử lý nội dung ghi chú, dựng HTML từ dữ liệu, sửa giao dịch và đăng xuất; cần kiểm tra lại trên bản tích hợp | Trung bình | Nguyễn Duy Anh (A53777) | Cần rà soát và retest |
| BUG-06 | Minh chứng SQL Q6 | Ảnh kết quả truy vấn Q6 trong báo cáo chưa thể hiện đầy đủ dữ liệu tháng 12/2026 | Thấp | Nguyễn Thị Xuân (A53736) | Cần thay ảnh minh chứng; đây là lỗi tài liệu, không phải lỗi chức năng |

## Quy trình xác nhận trạng thái

Một phát hiện chỉ được chuyển sang **Đã sửa** khi có thay đổi mã nguồn/tài liệu tương ứng và kết quả kiểm tra lại đạt yêu cầu. Với các lỗi liên quan đến bảo mật, cần xác nhận việc thay placeholder, rà soát lịch sử repository và thay mới thông tin xác thực có khả năng đã bị lộ.