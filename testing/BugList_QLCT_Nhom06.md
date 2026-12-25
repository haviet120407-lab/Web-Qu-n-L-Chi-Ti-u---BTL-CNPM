# Bug List — Web Quản lý chi tiêu cá nhân (Nhóm 6)

> BUG-01…BUG-06 là mã nội bộ của hồ sơ kiểm thử, chưa phải Jira issue key. Nhóm cần tạo issue Bug tương ứng trong Jira.

| Mã | Test Case | Mô tả | Mức độ | Người phụ trách đề xuất | Trạng thái |
|---|---|---|---|---|---|
| BUG-01 | TC-11 | Dashboard đọc `categoryName` trong khi API trả `category`; cột Danh mục không hiển thị | Cao | TV3 — Nguyễn Duy Anh (A53777) | Chờ sửa / retest |
| BUG-02 | TC-06, TC-07 | `api.js` tự điều hướng khi nhận HTTP 401; thông báo đăng nhập sai không hiển thị | Nghiêm trọng | TV3 — Nguyễn Duy Anh (A53777) | Chờ sửa / retest |
| BUG-03 | Bảo mật cấu hình | `.env.example` chứa giá trị dạng credential thay vì placeholder an toàn | Nghiêm trọng | TV2 — Nguyễn Thị Xuân (A53736) | Chặn merge cho tới khi xử lý |
| BUG-04 | TC-19, TC-22 | Thiếu CRUD danh mục riêng; frontend chưa có bộ lọc fromDate/toDate | Trung bình | TV2 + TV3 | Chưa hoàn thiện / cần xác nhận phạm vi |
| BUG-05 | TC-03, TC-09, TC-16, TC-18 | Rủi ro lỗi chuỗi khi sửa giao dịch có dấu nháy; cần escape dữ liệu; logout chưa gọi API; validation client chưa đủ | Trung bình | TV3 — Nguyễn Duy Anh (A53777) | Chờ sửa / retest |
| BUG-06 | Minh chứng SQL Q6 | Ảnh Q6 chưa hiển thị đầy đủ kết quả tháng 12/2026 | Thấp | TV2 — Nguyễn Thị Xuân (A53736) | Chờ chụp lại |

## Quy trình xử lý

1. Tạo Bug tương ứng trong Jira và ghi lại Jira key.
2. Gán người phụ trách và liên kết User Story / Test Case liên quan.
3. Dev commit thay đổi và cung cấp commit / PR.
4. TV1 retest theo TC liên quan và cập nhật trạng thái.
5. Chỉ chuyển Bug sang Done sau khi retest đạt.
