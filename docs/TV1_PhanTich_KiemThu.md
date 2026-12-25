# Phân tích yêu cầu và báo cáo kiểm thử

**Đề tài:** Ứng dụng Web Quản lý chi tiêu cá nhân (MVP)  
**Nhóm:** 06 — Lớp 261CSE153105  
**TV1:** Đinh Hà Việt (A53790)  
**Thành viên:** Nguyễn Thị Xuân (A53736), Nguyễn Duy Anh (A53777)

## 1. Phạm vi và phân công

TV1 phụ trách phân tích yêu cầu, chuẩn hóa User Story và tiêu chí chấp nhận, xây dựng Web Prototype, lập bộ Test Case, tổng hợp phát hiện kiểm thử và hoàn thiện hồ sơ báo cáo. Trong quá trình thực hiện, TV2 đảm nhiệm khởi tạo dự án và Jira Scrum Board thay cho phần Jira ban đầu dự kiến giao cho TV1. TV1 tiếp tục phối hợp chuẩn hóa yêu cầu, Product Backlog và nội dung kiểm thử; TV2 phụ trách CSDL/Backend; TV3 phụ trách Frontend và tích hợp API.

## 2. Web Prototype

Prototype HTML được xây dựng với Antigravity để minh họa luồng giao diện thay cho bản thiết kế Figma trực tuyến.

- Mã nguồn: [prototype/prototype.html](../prototype/prototype.html)
- Ảnh giao diện: [prototype/screenshots/](../prototype/screenshots/)

Prototype gồm sáu màn hình: Đăng nhập, Đăng ký, Dashboard, Giao dịch, Danh mục và Lọc & Thống kê. Đây là sản phẩm mô phỏng giao diện và trạng thái thao tác; không được xem là bằng chứng toàn bộ API hoặc luồng tích hợp E2E đã hoạt động.

## 3. Bộ kiểm thử

Workbook: [testing/TestCase_QLCT_Nhom06_TV1.xlsx](../testing/TestCase_QLCT_Nhom06_TV1.xlsx)

Workbook gồm bốn sheet:
- **TongHop:** tổng hợp số lượng Test Case theo trạng thái.
- **TestCases:** 24 Test Case với tám trường thông tin.
- **BugList:** danh sách phát hiện cần theo dõi.
- **KiemThuCheo:** biểu mẫu ghi nhận kết quả kiểm thử chéo.

### 3.1. Kết quả rà soát mã nguồn và kế hoạch retest

| Trạng thái ghi nhận | Số lượng | Diễn giải |
|---|---:|---|
| Đạt ở mức Code Audit | 6 | Đã đối chiếu logic mã nguồn/SQL; không đồng nghĩa E2E đã chạy thành công |
| Đạt một phần | 4 | Còn thiếu hành vi giao diện hoặc bước xác nhận |
| Không đạt | 3 | TC-11, TC-18 và TC-19 còn sai khác hoặc thiếu chức năng |
| Chờ chạy lại E2E | 9 | Bao gồm các luồng đăng ký/đăng nhập, khóa tạm, giao dịch và lọc |
| Chờ đo hiệu năng | 2 | TC-23 và TC-24 chưa có số đo thực tế |
| **Tổng** | **24** | |

Sau khi PR #3 (Backend) được merge vào `main`, mã nguồn Frontend xử lý HTTP 401 đã có thay đổi: endpoint xác thực được loại trừ khỏi nhánh tự chuyển hướng. Vì vậy TC-06 và TC-07 được chuyển từ Không đạt sang Chờ chạy lại, không được tự động coi là Passed. Cần chạy thử đăng nhập sai mật khẩu và email không tồn tại trên trình duyệt để xác nhận thông báo lỗi chung.

Các trường hợp chưa chạy trên môi trường tích hợp hoặc chưa có log/ảnh minh chứng không được tính là Passed.

## 4. Danh sách phát hiện

Các mã BUG-01…BUG-06 là mã tham chiếu nội bộ của hồ sơ kiểm thử, không phải Jira issue key.

| Mã | Test Case / phạm vi | Nội dung phát hiện | Mức độ | Trạng thái rà soát |
|---|---|---|---|---|
| BUG-01 | TC-11 | Dashboard sử dụng trường categoryName trong khi API trả về category, có thể làm trống cột Danh mục | Cao | Cần sửa và retest |
| BUG-02 | TC-06, TC-07 | Mã nguồn apiFetch đã loại trừ endpoint auth khỏi nhánh tự chuyển hướng khi HTTP 401 | Cao | Chờ retest TC-06/07; chưa xác nhận E2E |
| BUG-03 | Cấu hình bảo mật | Tệp backend/.env.example trên main từng chứa giá trị cấu hình không phải placeholder ở trường nhạy cảm | Nghiêm trọng | Chờ thay placeholder, rà soát lịch sử Git và xoay vòng bí mật nếu giá trị cũ là thông tin thật |
| BUG-04 | TC-19, TC-22 | Ứng dụng chính chưa có đầy đủ CRUD danh mục riêng và giao diện lọc theo khoảng ngày | Trung bình | Chưa hoàn thiện |
| BUG-05 | TC-03, TC-09, TC-16, TC-18 | Còn rủi ro khi xử lý ghi chú, dựng HTML từ dữ liệu, sửa giao dịch và đăng xuất; cần kiểm tra lại trên bản tích hợp | Trung bình | Cần sửa/kiểm tra lại |
| BUG-06 | Minh chứng SQL Q6 | Ảnh kết quả truy vấn Q6 chưa thể hiện đầy đủ dòng dữ liệu tháng 12/2026 | Thấp | Cần thay ảnh minh chứng; đây là lỗi tài liệu, không phải lỗi chức năng |

## 5. Giới hạn và điều kiện đánh giá

1. Prototype HTML chỉ minh họa giao diện và luồng sử dụng; không thay thế kiểm thử API.
2. Code Audit là hoạt động đối chiếu mã nguồn và logic, không tương đương kiểm thử hệ thống trên môi trường chạy thật.
3. Kết quả hiệu năng chỉ được kết luận khi có số đo, môi trường, số lần chạy và dữ liệu kiểm thử cụ thể.
4. Kiểm thử chéo chỉ được ghi nhận khi có kết quả thực hiện và biên bản/bằng chứng tương ứng.
5. Trạng thái Bug và Test Case cần được cập nhật sau khi sửa lỗi và chạy lại.

## 6. Kết luận

Nhóm đã xây dựng bộ tài liệu phân tích, Prototype giao diện sáu màn hình, 24 Test Case và danh sách phát hiện phục vụ rà soát chất lượng MVP. Kết quả hiện tại cho thấy một số hạng mục đã được đối chiếu ở mức mã nguồn, nhưng vẫn còn các trường hợp cần kiểm thử tích hợp, đo hiệu năng và xử lý vấn đề bảo mật cấu hình. Vì vậy, báo cáo không kết luận toàn bộ hệ thống đã hoàn tất kiểm thử E2E.

## 7. Phân công và tỷ lệ đóng góp

Theo phân công điều chỉnh, Nguyễn Thị Xuân (TV2) đảm nhiệm việc khởi tạo dự án và Jira Scrum Board thay cho phần việc Jira ban đầu dự kiến giao cho Đinh Hà Việt (TV1). Tỷ lệ đóng góp ước tính được cân đối như sau:

| Thành viên | Phạm vi đóng góp chính | Tỷ lệ |
|---|---|---:|
| Đinh Hà Việt (TV1) | Phân tích yêu cầu, User Story/Acceptance Criteria, Prototype Antigravity, 24 Test Case, Bug List, báo cáo và hồ sơ kiểm thử | 32% |
| Nguyễn Thị Xuân (TV2) | Khởi tạo dự án/board Jira, ERD, SQL Server, dữ liệu mẫu, truy vấn Q1–Q10, Backend Node.js/Express và kiểm thử API | 35% |
| Nguyễn Duy Anh (TV3) | Frontend HTML/CSS/JavaScript, tích hợp API, nhánh Git/Pull Request, README và phối hợp tích hợp | 33% |
| **Tổng** |  | **100%** |

Tỷ lệ là ước tính theo phạm vi công việc thực tế và cần được cả ba thành viên xác nhận trước khi ký báo cáo.
