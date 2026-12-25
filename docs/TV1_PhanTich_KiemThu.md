# Hồ sơ phân tích và kiểm thử — TV1

**Dự án:** Web Quản lý chi tiêu cá nhân (MVP) — Nhóm 6  
**Lớp:** 261CSE153105  
**TV1:** Đinh Hà Việt — A53790  
**Thành viên:** Nguyễn Thị Xuân — A53736; Nguyễn Duy Anh — A53777  
**Cập nhật hồ sơ:** 25/12/2026

## 1. Phạm vi phần TV1

- Quản trị yêu cầu nghiệp vụ, Product Backlog và theo dõi Jira.
- Phân tích Scope, Stakeholder, Functional / Non-functional Requirements, User Story, Acceptance Criteria và Business Rules.
- Dựng Web Prototype HTML bằng Antigravity thay cho file Figma; prototype chạy local bằng Live Server.
- Lập và rà soát 24 Test Case theo mẫu 8 cột.
- Ghi nhận 6 lỗi tích hợp trong Bug List để chuyển thành issue Bug trên Jira.
- Tổng hợp phần phân tích, thiết kế giao diện, kiểm thử và kết luận trong báo cáo nhóm.

## 2. Web Prototype

File: [prototype/prototype.html](../prototype/prototype.html)

Prototype có 6 màn hình: Đăng nhập, Đăng ký, Dashboard, Giao dịch, Danh mục và Lọc & Thống kê. Prototype được dùng để minh họa luồng và trạng thái giao diện; không được tính là bằng chứng API hoặc toàn bộ tính năng đã tích hợp E2E.

**Cách mở:** tải repository, mở `prototype/prototype.html` bằng VS Code Live Server hoặc trình duyệt phù hợp. Một số liên kết trong mockup mô phỏng đường dẫn frontend chạy local; nếu cấu trúc frontend thay đổi thì cần cập nhật lại đường dẫn.

## 3. Test Case

File: [testing/TestCase_QLCT_Nhom06.xlsx](../testing/TestCase_QLCT_Nhom06.xlsx)

Workbook gồm 4 sheet:
- `TongHop`: số lượng và tỷ lệ theo trạng thái.
- `TestCases`: 24 test case, chuẩn hóa thành 8 cột theo yêu cầu.
- `BugList`: 6 lỗi phát hiện qua code audit / rà soát tích hợp.
- `KiemThuCheo`: nơi ghi nhận kết quả khi nhóm thực hiện kiểm thử chéo.

### 3.1. Trạng thái kiểm thử hiện có

| Trạng thái | Số lượng | Diễn giải |
|---|---:|---|
| Đạt (Code Audit) | 6 | Đã đối chiếu logic mã nguồn / SQL; chưa đồng nghĩa E2E chạy thành công |
| Đạt một phần | 4 | Còn thiếu bước UI / validation / hành vi phụ |
| Không đạt | 5 | Có lỗi cần xử lý |
| Chờ chạy lại | 7 | Cần chạy E2E sau khi merge và tích hợp |
| Chờ đo thực tế | 2 | Đo thời gian tải / API trên môi trường chạy |
| **Tổng** | **24** | |

Không chuyển các trường hợp chờ thành Đạt khi chưa có kết quả chạy và bằng chứng. Cập nhật cột Actual / Status sau mỗi lần retest.

## 4. Bug Register

Mã BUG-01…BUG-06 dưới đây là mã nhận diện trong hồ sơ kiểm thử; cần tạo issue Bug tương ứng trên Jira và điền key Jira thực tế sau khi tạo.

| Mã | TC liên quan | Mô tả | Mức độ | Người phụ trách đề xuất |
|---|---|---|---|---|
| BUG-01 | TC-11 | Dashboard đọc `categoryName` trong khi API trả `category`, khiến danh mục không hiển thị | Cao | TV3 — Nguyễn Duy Anh |
| BUG-02 | TC-06, TC-07 | `api.js` tự điều hướng khi nhận HTTP 401, khiến thông báo đăng nhập sai không hiển thị | Nghiêm trọng | TV3 — Nguyễn Duy Anh |
| BUG-03 | Bảo mật cấu hình | `.env.example` có giá trị dạng credential thay vì placeholder; cần thay bằng placeholder và xoay vòng credential nếu là thông tin thật | Nghiêm trọng | TV2 — Nguyễn Thị Xuân |
| BUG-04 | TC-19, TC-22 | Chưa có API/UI CRUD danh mục riêng; frontend chưa có input `fromDate` / `toDate` dù backend có xử lý lọc ngày | Trung bình | TV2 + TV3 |
| BUG-05 | TC-03, TC-09, TC-16, TC-18 | Sửa giao dịch có rủi ro lỗi khi ghi chú chứa dấu nháy; cần escape nội dung trước khi render; logout chưa gọi API logout; validation mật khẩu client chưa đầy đủ | Trung bình | TV3 — Nguyễn Duy Anh |
| BUG-06 | Minh chứng SQL Q6 | Ảnh Q6 chưa hiển thị đầy đủ dòng tháng 12/2026 | Thấp | TV2 — Nguyễn Thị Xuân |

## 5. Gợi ý map vào Jira

Dự kiến liên kết các bug với User Story:
- BUG-01 → US-03 (Dashboard).
- BUG-02 → US-02 (Đăng nhập).
- BUG-03 → US-01 / US-02 và NFR bảo mật.
- BUG-04 → US-06 (Danh mục), US-07 / US-08 (Lọc & thống kê).
- BUG-05 → US-01 / US-02 / US-05 (Auth, logout, cập nhật giao dịch).
- BUG-06 → Task minh chứng SQL / truy vấn Q6.

**Lưu ý:** Các mã BUG trên chưa phải Jira issue key. Khi tạo Bug trên Jira, điền key Jira sinh ra vào workbook hoặc bảng theo dõi của nhóm.

## 6. Điều kiện đóng kiểm thử

1. Mã nguồn backend và frontend đã merge vào `main` theo PR được review.
2. Chạy lại TC-01, TC-05, TC-08, TC-10, TC-13, TC-20, TC-21 trên SQL Server thật.
3. Re-test TC-06, TC-07, TC-11, TC-18 sau khi dev báo sửa bug.
4. Đo TC-23, TC-24 bằng DevTools / Network; ghi rõ môi trường, số lần chạy và kết quả.
5. Lưu ảnh hoặc log kiểm thử có thể đối chiếu; cập nhật Actual / Status trong Excel.
6. TV1 chỉ xác nhận Done cho test sau khi có bằng chứng phù hợp.

## 7. Git workflow của TV1

Các file phân tích, prototype và test được tập hợp trên nhánh `docs-testing`. Sau khi nhóm review nội dung và đường dẫn, tạo Pull Request về `main`; không tự merge các thay đổi code của TV2 / TV3.
