# Nội dung Jira bàn giao — TV1 (Đinh Hà Việt, A53790)

> Đây là nội dung copy-ready, chưa được ghi trực tiếp lên Jira trong phiên này. Xác nhận lại issue hiện có trước khi tạo mới để tránh trùng.

## QLCT-4 — Task của TV1

**Tiêu đề đề xuất:** Phân tích nghiệp vụ, Web Prototype Antigravity và kiểm thử chất lượng MVP

**Assignee:** Đinh Hà Việt (A53790)

**Estimate:** đề xuất nhóm thống nhất lại; báo cáo cũ ghi QLCT-4 = 0 SP. Không tự ghi Done trước khi đính kèm bằng chứng.

**Mô tả:**

- Rà soát yêu cầu đề bài, xác định Scope, Stakeholder, FR/NFR, User Story, Acceptance Criteria và Business Rules.
- Dựng Web Prototype HTML 6 màn hình bằng Antigravity thay Figma: Đăng nhập, Đăng ký, Dashboard, Giao dịch, Danh mục, Lọc & Thống kê.
- Lập và chuẩn hóa 24 Test Case theo 8 cột yêu cầu.
- Lập Bug List gồm 6 lỗi phát hiện qua code audit / rà soát tích hợp.
- Hoàn thiện phần phân tích, thiết kế giao diện, kiểm thử, kết luận trong báo cáo.
- Tạo nhánh `docs-testing`, lưu tài liệu Markdown; bổ sung workbook và prototype HTML rồi tạo PR về `main`.

**Acceptance Criteria:**

1. Có tài liệu phân tích Scope, Stakeholder, FR/NFR, User Story, AC và BR.
2. Prototype HTML có 6 màn hình và mở được local.
3. Workbook có ít nhất 15 TC; bộ hiện tại có 24 TC và đúng 8 cột chuẩn.
4. Có Bug List 6 lỗi với mô tả, mức độ, TC liên quan, owner đề xuất và trạng thái.
5. Báo cáo phân biệt rõ prototype UI, code audit và kiểm thử E2E.
6. Tài liệu được commit trên `docs-testing`; PR được tạo để nhóm review.

## 6 bug cần ghi nhận trong Jira

| Mã nội bộ | Tiêu đề issue Bug đề xuất | Người xử lý | Priority |
|---|---|---|---|
| BUG-01 | Dashboard không hiển thị tên danh mục giao dịch | Nguyễn Duy Anh | High |
| BUG-02 | Đăng nhập sai không hiển thị thông báo HTTP 401 phù hợp | Nguyễn Duy Anh | Highest |
| BUG-03 | Tệp `.env.example` có giá trị cấu hình dạng credential | Nguyễn Thị Xuân | Highest |
| BUG-04 | Thiếu CRUD danh mục riêng và bộ lọc ngày trên giao diện | Xuân + Duy Anh | Medium |
| BUG-05 | Xử lý ghi chú giao dịch, render nội dung và logout chưa an toàn/đủ | Nguyễn Duy Anh | Medium |
| BUG-06 | Ảnh minh chứng SQL Q6 chưa hiển thị đủ tháng 12/2026 | Nguyễn Thị Xuân | Low |

**Lưu ý:** BUG-01...BUG-06 là mã trong hồ sơ TV1, không phải Jira issue key. Sau khi tạo, ghi key Jira thật vào Bug List và liên kết với User Story / Test Case liên quan.

## Trạng thái kiểm thử đang ghi nhận

| Trạng thái | Số lượng |
|---|---:|
| Đạt ở mức Code Audit | 6 |
| Đạt một phần | 4 |
| Không đạt | 5 |
| Chờ chạy lại E2E | 7 |
| Chờ đo hiệu năng | 2 |
| Tổng | 24 |

Không chuyển test case đang chờ sang Done khi chưa có log, ảnh hoặc xác nhận chạy thực tế.