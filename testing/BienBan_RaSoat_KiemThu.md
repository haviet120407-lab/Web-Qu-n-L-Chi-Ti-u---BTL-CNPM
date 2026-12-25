# Biên bản rà soát và kiểm thử tích hợp — Nhóm 06

**Sản phẩm:** Web Quản lý chi tiêu cá nhân (MVP)  
**Phạm vi:** Frontend, Backend API, SQL Server và hồ sơ 24 Test Case  
**Phiên bản rà soát:** nhánh `main`, sau khi hợp nhất PR #4 và các chỉnh sửa kiểm thử tiếp theo.

## 1. Phương pháp và giới hạn

Đợt rà soát này gồm đối chiếu mã nguồn Frontend/Backend, kiểm tra hợp đồng dữ liệu API, rà soát truy vấn có tham số và cập nhật các phát hiện. Môi trường SQL Server và trình duyệt chạy ứng dụng của nhóm không được kết nối trong phiên rà soát này, vì vậy **không ghi nhận kết quả E2E là Passed** nếu chưa có thao tác chạy thật và ảnh/log chứng minh.

## 2. Các chỉnh sửa đã thực hiện trên mã nguồn

| Hạng mục | Kết quả rà soát | Thay đổi |
|---|---|---|
| Dashboard — tên danh mục (BUG-01 / TC-11) | API trả `category`, giao diện cũ đọc `categoryName` | Đã sửa giao diện ưu tiên đọc `category` và giữ tương thích `categoryName` |
| Dashboard — nội dung giao dịch | Dữ liệu ghi chú/danh mục được chèn vào HTML | Đã escape dữ liệu động trước khi render |
| Giao dịch — nội dung bảng | Dữ liệu ngày, danh mục, ghi chú được chèn vào HTML | Đã escape các trường văn bản động |
| Giao dịch — thao tác sửa | Trước đây truyền cả object vào inline handler | Đã chuyển sang tra cứu object theo chỉ số trong danh sách hiện tại |
| Lọc giao dịch | Backend đã kiểm tra định dạng tháng/ngày, khoảng ngày và dùng tham số SQL | Đã đối chiếu mã nguồn; cần chạy API thật để xác nhận |
| Sửa/xóa giao dịch | Truy vấn giới hạn theo mã giao dịch và người dùng đăng nhập | Đã đối chiếu mã nguồn; cần kiểm thử hai tài khoản để xác nhận phân quyền |

## 3. Ma trận kiểm thử hồi quy cần chạy trên máy nhóm

| Mã | Nội dung | Kết quả rà soát mã nguồn | Trạng thái kiểm thử thực tế |
|---|---|---|---|
| RT-01 | Đăng ký tài khoản hợp lệ | Có xử lý tạo tài khoản và băm mật khẩu | Chờ chạy |
| RT-02 | Đăng ký thiếu họ tên/email/mật khẩu ngắn | Có kiểm tra dữ liệu và trả HTTP 400 | Chờ chạy |
| RT-03 | Đăng ký email trùng | Có xử lý lỗi SQL duplicate key, HTTP 409 | Chờ chạy |
| RT-04 | Đăng nhập đúng | Có xác thực mật khẩu và cấp JWT | Chờ chạy |
| RT-05 | Đăng nhập sai/email không tồn tại | Có phản hồi lỗi chung; Frontend không tự chuyển hướng với endpoint auth | Chờ chạy |
| RT-06 | Sai mật khẩu đủ số lần | Có logic khóa tạm theo số lần cấu hình | Chờ chạy |
| RT-07 | Mở Dashboard sau đăng nhập | API trả tổng thu/chi/số dư và 5 giao dịch gần nhất | Chờ chạy |
| RT-08 | Tên danh mục trên Dashboard | Đã sửa đọc đúng trường `category` | Chờ retest |
| RT-09 | Thêm giao dịch thu/chi hợp lệ | Có kiểm tra loại, danh mục, số tiền, ngày và insert tham số hóa | Chờ chạy |
| RT-10 | Thêm giao dịch với số tiền/ngày không hợp lệ | Backend có kiểm tra và trả HTTP 400 | Chờ chạy |
| RT-11 | Tìm kiếm theo ghi chú/danh mục | Backend có điều kiện LIKE tham số hóa | Chờ chạy |
| RT-12 | Lọc theo loại và tháng | Backend có lọc theo type/month | Chờ chạy |
| RT-13 | Lọc từ ngày/đến ngày | Backend hỗ trợ fromDate/toDate; giao diện hiện tại chưa có đủ hai ô lọc | Chưa đạt giao diện |
| RT-14 | Sửa giao dịch của chính mình | Backend giới hạn theo id và userId | Chờ chạy |
| RT-15 | Sửa giao dịch của tài khoản khác | Backend chỉ tìm/cập nhật giao dịch thuộc userId hiện tại | Chờ chạy với hai tài khoản |
| RT-16 | Xóa giao dịch của chính mình | Backend giới hạn theo id và userId | Chờ chạy |
| RT-17 | Xóa giao dịch của tài khoản khác | Backend giới hạn theo id và userId | Chờ chạy với hai tài khoản |
| RT-18 | Đăng xuất và truy cập lại trang riêng tư | Frontend xóa token; cần xác nhận điều hướng trên trình duyệt | Chờ chạy |
| RT-19 | Quản lý danh mục riêng (thêm/sửa/xóa) | Ứng dụng hiện mới hỗ trợ lấy danh mục và tự tạo khi thêm giao dịch | Chưa đạt phạm vi CRUD riêng |
| RT-20 | Ghi chú chứa ký tự HTML đặc biệt | Đã bổ sung escape khi hiển thị ở Dashboard/Giao dịch | Chờ retest |
| RT-21 | Kiểm tra dữ liệu rỗng trên danh sách | Có trạng thái danh sách rỗng | Chờ chạy |
| RT-22 | Lọc khoảng ngày trên giao diện | Backend có hỗ trợ nhưng giao diện chưa có trường fromDate/toDate | Chưa đạt giao diện |
| RT-23 | Đo thời gian phản hồi | Chưa có số liệu đo thực tế | Chờ đo |
| RT-24 | Kiểm thử tải/độ ổn định | Chưa có kịch bản và số liệu đo | Chờ đo |

## 4. Các tồn tại cần ghi trung thực

1. **TC-19:** Chưa có giao diện CRUD danh mục độc lập; không đánh dấu Passed.
2. **TC-22:** Backend nhận được lọc ngày nhưng giao diện hiện chỉ cung cấp lọc tháng và từ khóa/loại; không đánh dấu Passed.
3. **TC-23, TC-24:** Chưa đo hiệu năng; cần ghi môi trường, số lượng request, số lần chạy và kết quả.
4. **TC-06/07, TC-11, TC-16/18:** cần chạy lại trên trình duyệt với Backend và SQL Server thực tế.
5. **Kiểm thử phân quyền:** cần tạo ít nhất hai tài khoản để thử truy cập/sửa/xóa chéo dữ liệu.

## 5. Hướng dẫn chạy kiểm thử tích hợp

1. Chạy script `database/quanlychitieu.sql` trên SQL Server ở môi trường dữ liệu thử nghiệm.
2. Tạo `backend/.env` cục bộ từ cấu hình mẫu, điền thông tin kết nối SQL Server của máy chạy.
3. Tại thư mục `backend`, chạy `npm install` và `npm start`.
4. Mở `frontend/index.html` qua Live Server.
5. Thực hiện RT-01 đến RT-22, chụp ảnh các màn hình kết quả và ghi nhận mã phản hồi API khi phù hợp.
6. Chạy RT-23/24 riêng; không suy diễn kết quả hiệu năng từ việc trang tải được.

## 6. Kết luận

Mã nguồn đã được chỉnh sửa đối với lỗi hiển thị tên danh mục trên Dashboard và việc render dữ liệu động ở các bảng. Backend có các kiểm tra dữ liệu đầu vào, truy vấn tham số hóa và giới hạn thao tác giao dịch theo người dùng. Tuy nhiên, các nhận định này là kết quả rà soát mã nguồn; nhóm vẫn phải chạy kiểm thử tích hợp trên máy có SQL Server để xác nhận. Hai chức năng CRUD danh mục riêng và lọc khoảng ngày trên giao diện còn thiếu; hiệu năng chưa được đo. Không kết luận hệ thống đã đạt toàn bộ 24 Test Case.
