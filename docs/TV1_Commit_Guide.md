# Hướng dẫn chốt phần TV1 lên GitHub

Nhánh TV1: `docs-testing`.

## 1. Các file cần đưa lên nhánh

| File đã chuẩn bị trên máy | Đường dẫn trong repository |
|---|---|
| `TestCase_QLCT_Nhom06_TV1.xlsx` | `testing/TestCase_QLCT_Nhom06.xlsx` |
| `prototype.html` | `prototype/prototype.html` |
| Tài liệu phân tích & kiểm thử | `docs/TV1_PhanTich_KiemThu.md` (đã commit) |
| Bug register | `testing/BugList_QLCT_Nhom06.md` (đã commit) |

## 2. Lệnh Git để đưa 2 file nhị phân lên nhánh

1. Tải hai file từ gói bàn giao của TV1.
2. Mở Terminal tại thư mục đã clone repository.
3. Chạy các lệnh sau:

`git checkout docs-testing`

`mkdir -p testing prototype`

`cp /duong-dan-tai-ve/TestCase_QLCT_Nhom06_TV1.xlsx testing/TestCase_QLCT_Nhom06.xlsx`

`cp /duong-dan-tai-ve/prototype.html prototype/prototype.html`

`git add testing/TestCase_QLCT_Nhom06.xlsx prototype/prototype.html`

`git commit -m "test(tv1): add 24 test cases and Antigravity prototype"`

`git push origin docs-testing`

## 3. Kiểm tra trước Pull Request

- Mở workbook và kiểm tra 4 sheet: TongHop, TestCases, BugList, KiemThuCheo.
- TestCases có 24 kịch bản, đúng 8 cột chuẩn.
- Mở `prototype/prototype.html`, thử lần lượt 6 màn hình.
- Đối chiếu các mã BUG-01...BUG-06 trong workbook và Markdown.
- Không commit file `.env`, mật khẩu, JWT secret hoặc credential thật.

## 4. Pull Request

- Base: `main`.
- Compare: `docs-testing`.
- Title: `docs(tv1): add analysis, Antigravity prototype and QA artifacts`.
- Mô tả: phần phân tích nghiệp vụ, prototype giao diện, 24 Test Case và Bug List của TV1.
- Chỉ merge sau khi nhóm review đường dẫn và kiểm tra bản nộp.

## 5. Jira

Phiên này không có kết nối Jira trực tiếp. Nội dung đề xuất cho QLCT-4 và sáu bug đã được soạn trong `docs/TV1_Jira_QLCT4_Handoff.md`; nhóm nhập vào board và đối chiếu key thực tế.