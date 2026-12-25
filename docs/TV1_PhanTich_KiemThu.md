# Phân tích yêu cầu và báo cáo kiểm thử

**Đề tài:** Ứng dụng Web Quản lý chi tiêu cá nhân (MVP)  
**Nhóm:** 06 — Lớp 261CSE153105  
**TV1:** Đinh Hà Việt (A53790)  
**Thành viên:** Nguyễn Thị Xuân (A53736), Nguyễn Duy Anh (A53777)

## 1. Phạm vi công việc

TV1 phụ trách phân tích yêu cầu, tổng hợp Product Backlog và tiêu chí chấp nhận, xây dựng Web Prototype giao diện, lập bộ Test Case, tổng hợp phát hiện kiểm thử và phối hợp quản lý công việc trên Jira/GitHub.

Tài liệu này ghi nhận kết quả phân tích và kiểm thử của nhóm; không thay thế báo cáo tổng thể, mã nguồn hoặc bằng chứng chạy kiểm thử.

## 2. Web Prototype

Prototype HTML được xây dựng với Antigravity để minh họa luồng giao diện thay cho bản thiết kế Figma trực tuyến.

- Mã nguồn: [prototype/prototype.html](../prototype/prototype.html)
- Ảnh giao diện: [prototype/screenshots/](../prototype/screenshots/)

Prototype gồm sáu màn hình: Đăng nhập, Đăng ký, Dashboard, Giao dịch, Danh mục và Lọc & Thống kê. Các màn hình thể hiện luồng thao tác và một số trạng thái lỗi nghiệp vụ. Đây là sản phẩm mô phỏng giao diện; không được xem là bằng chứng cho thấy toàn bộ API hoặc luồng tích hợp E2E đã hoạt động.

## 3. Bộ kiểm thử

Workbook: [testing/TestCase_QLCT_Nhom06_TV1.xlsx](../testing/TestCase_QLCT_Nhom06_TV1.xlsx)

Workbook gồm bốn sheet:
- **TongHop:** tổng hợp số lượng Test Case theo trạng thái.
- **TestCases:** 24 Test Case với tám trường thông tin: mã kiểm thử, User Story/AC/BR, mục đích, dữ liệu chuẩn bị, các bước, kết quả mong đợi, kết quả thực tế và trạng thái.
- **BugList:** danh sách phát hiện cần theo dõi.
- **KiemThuCheo:** biểu mẫu ghi nhận kết quả kiểm thử chéo.

### 3.1. Kết quả rà soát hiện có

| Trạng thái ghi nhận | Số lượng | Diễn giải |
|---|---:|---|
| Đạt ở mức Code Audit | 6 | Đã đối chiếu logic mã nguồn/SQL; chưa đồng nghĩa với kiểm thử E2E thành công |
| Đạt một phần | 4 | Còn thiếu hành vi giao diện hoặc bước xác nhận |
| Không đạt | 5 | Có sai khác so với kết quả mong đợi tại thời điểm rà soát |
| Chờ chạy lại E2E | 7 | Cần thực thi trên môi trường tích hợp |
| Chờ đo hiệu năng | 2 | Chưa có số đo thực tế đủ để kết luận |
| **Tổng** | **24** | |

Các số liệu trên là trạng thái của bộ kiểm thử tại thời điểm lập hồ sơ. Những trường hợp chưa chạy trên môi trường tích hợp hoặc chưa có log/ảnh minh chứng không được tính là Passed. Các Test Case liên quan đến mã nguồn đã thay đổi cần được chạy lại trước khi chốt kết quả cuối cùng.

## 4. Danh sách phát hiện

Các mã BUG-01…BUG-06 là mã tham chiếu nội bộ trong hồ sơ kiểm thử, không phải Jira issue key.

| Mã | Test Case / phạm vi | Nội dung phát hiện | Mức độ | Trạng thái rà soát |
|---|---|---|---|---|
| BUG-01 | TC-11 | Dashboard sử dụng tên trường danh mục không khớp dữ liệu API (categoryName/category), có thể làm trống cột Danh mục | Cao | Cần sửa và retest |
| BUG-02 | TC-06, TC-07 | Hành vi xử lý HTTP 401 từng làm gián đoạn hiển thị lỗi đăng nhập. Mã nguồn hiện tại đã loại trừ endpoint xác thực khỏi nhánh tự chuyển hướng | Cao | Cần chạy lại TC-06/07; chưa kết luận E2E đạt |
| BUG-03 | Cấu hình bảo mật | Tệp backend/.env.example trên nhánh main chứa giá trị cấu hình không phải placeholder rõ ràng ở các trường nhạy cảm | Nghiêm trọng | Chặn phát hành cho tới khi thay placeholder, rà soát lịch sử và xoay vòng bí mật nếu là thông tin thật |
| BUG-04 | TC-19, TC-22 | Ứng dụng chính chưa có đầy đủ CRUD danh mục riêng và giao diện lọc theo khoảng ngày | Trung bình | Chưa hoàn thiện |
| BUG-05 | TC-03, TC-09, TC-16, TC-18 | Còn rủi ro xử lý dữ liệu đầu vào/hiển thị ghi chú, thao tác sửa giao dịch và luồng đăng xuất; cần kiểm tra lại trên bản tích hợp | Trung bình | Cần sửa/kiểm tra lại |
| BUG-06 | Minh chứng SQL Q6 | Ảnh kết quả truy vấn Q6 trong báo cáo chưa thể hiện đầy đủ dòng dữ liệu tháng 12/2026 | Thấp | Lỗi minh chứng tài liệu; cần thay ảnh rõ ràng, không phải lỗi chức năng ứng dụng |

## 5. Giới hạn và điều kiện đánh giá

1. Prototype HTML chỉ minh họa giao diện và luồng sử dụng; không thay thế kiểm thử API.
2. Code Audit là hoạt động đối chiếu mã nguồn và logic, không tương đương kiểm thử hệ thống trên môi trường chạy thật.
3. Kết quả hiệu năng chỉ được kết luận khi có số đo, môi trường, số lần chạy và dữ liệu kiểm thử cụ thể.
4. Kiểm thử chéo chỉ được ghi nhận khi có kết quả thực hiện và biên bản/bằng chứng tương ứng.
5. Trạng thái Bug và Test Case cần được cập nhật sau khi sửa lỗi và chạy lại.

## 6. Kết luận

Nhóm đã xây dựng bộ tài liệu phân tích, Prototype giao diện sáu màn hình, 24 Test Case và danh sách phát hiện phục vụ rà soát chất lượng MVP. Kết quả hiện tại cho thấy một số hạng mục đã được đối chiếu ở mức mã nguồn, nhưng vẫn còn các trường hợp cần kiểm thử tích hợp, đo hiệu năng và xử lý vấn đề bảo mật cấu hình. Vì vậy, báo cáo không kết luận toàn bộ hệ thống đã hoàn tất kiểm thử E2E.
