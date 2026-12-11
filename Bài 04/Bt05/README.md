# BÀI 4 - BT05: XÂY DỰNG WEBSITE QUẢN LÝ SÁCH BẰNG EXPRESS

## 1. Giới thiệu

Website quản lý sách được xây dựng bằng nền tảng Node.js và Express Framework theo mô hình MVC (Model - View - Controller).

Ứng dụng giúp người dùng quản lý thông tin sách một cách thuận tiện thông qua giao diện website. Mỗi quyển sách gồm các thông tin: mã sách, tên sách, tác giả, thể loại, năm xuất bản và số lượng.

Giao diện được thiết kế bằng Pug Template Engine kết hợp HTML và CSS, sử dụng tông màu xanh dương, tím và trắng tạo cảm giác hiện đại, dễ nhìn và thân thiện với người sử dụng.

## 2. Các chức năng chính

### 2.1. Quản lý danh sách sách
- Hiển thị danh sách các quyển sách.
- Hiển thị mã sách, tên sách, tác giả, thể loại, năm xuất bản và số lượng.
- Thống kê tổng số sách đang hiển thị.

### 2.2. Xem chi tiết sách
- Xem thông tin chi tiết của từng quyển sách.
- Hiển thị đầy đủ thông tin của sách được chọn.

### 2.3. Thêm sách
- Nhập mã sách.
- Nhập tên sách.
- Nhập tên tác giả.
- Nhập thể loại.
- Nhập năm xuất bản.
- Nhập số lượng.
- Kiểm tra dữ liệu trước khi lưu.

### 2.4. Sửa thông tin sách
- Chọn quyển sách cần chỉnh sửa.
- Hiển thị thông tin hiện tại.
- Cập nhật thông tin mới.
- Lưu thông tin sau khi chỉnh sửa.

### 2.5. Xóa sách
- Cho phép xóa sách khỏi danh sách.
- Hiển thị hộp thoại xác nhận trước khi xóa.

### 2.6. Tìm kiếm sách
- Tìm kiếm theo mã sách.
- Tìm kiếm theo tên sách.
- Tìm kiếm theo tác giả.
- Tìm kiếm theo thể loại.

## 3. Công nghệ sử dụng

- **Node.js:** Môi trường chạy JavaScript phía máy chủ.
- **Express.js:** Framework xây dựng ứng dụng web.
- **Pug:** Template Engine tạo giao diện.
- **HTML:** Xây dựng cấu trúc trang web.
- **CSS:** Trang trí giao diện, màu sắc, nền và bố cục.
- **JavaScript:** Xử lý dữ liệu và các chức năng quản lý sách.
- **Git và GitHub:** Quản lý và lưu trữ mã nguồn.

## 4. Cấu trúc thư mục theo mô hình MVC

```text
Bt05/
│
├── app.js
├── package.json
├── package-lock.json
├── README.md
│
├── models/
│   └── bookModel.js
│
├── controllers/
│   └── bookController.js
│
├── routes/
│   └── bookRoutes.js
│
├── views/
│   ├── layout.pug
│   ├── books.pug
│   ├── detail.pug
│   ├── form.pug
│   └── error.pug
│
└── public/
    └── style.css
```

### Vai trò của từng thành phần

- **Models:** Quản lý dữ liệu sách, tìm kiếm, thêm, sửa và xóa sách.
- **Views:** Chứa các giao diện Pug hiển thị cho người dùng.
- **Controllers:** Tiếp nhận yêu cầu, kiểm tra dữ liệu và xử lý chức năng.
- **Routes:** Khai báo các đường dẫn và kết nối đến Controller.
- **Public:** Chứa CSS để trang trí giao diện.
- **app.js:** Cấu hình Express, Middleware, Routes và khởi động máy chủ.

## 5. Quy trình hoạt động của ứng dụng

1. Người dùng truy cập website bằng trình duyệt.
2. Express tiếp nhận yêu cầu HTTP.
3. Middleware ghi nhật ký thời gian, phương thức HTTP và đường dẫn truy cập.
4. Routes xác định chức năng người dùng yêu cầu.
5. Controller tiếp nhận và xử lý dữ liệu.
6. Model thực hiện thao tác với danh sách sách.
7. Pug hiển thị kết quả lên giao diện.
8. Nếu có lỗi, Middleware xử lý lỗi và trả về thông báo phù hợp.

## 6. Middleware và kiểm tra dữ liệu

Ứng dụng sử dụng Middleware để ghi nhật ký truy cập máy chủ, giúp theo dõi các yêu cầu gửi đến website.

Thông tin ghi nhật ký gồm:
- Thời gian truy cập.
- Phương thức HTTP.
- Đường dẫn được truy cập.

Ứng dụng kiểm tra dữ liệu đầu vào:
- Mã sách không được để trống.
- Tên sách không được để trống.
- Tác giả không được để trống.
- Thể loại không được để trống.
- Năm xuất bản phải là số nguyên hợp lệ.
- Số lượng phải là số nguyên không âm.
- Không cho phép trùng mã sách.

Ngoài ra, ứng dụng có Middleware xử lý lỗi và thông báo khi người dùng truy cập đường dẫn không tồn tại.

## 7. Các lệnh cài đặt và chạy chương trình

Mở Terminal tại thư mục Bt05.

Cài đặt các thư viện:

```bash
npm install
```

Khởi động ứng dụng:

```bash
npm start
```

Chạy chế độ phát triển:

```bash
npm run dev
```

Địa chỉ truy cập:

```text
http://localhost:3000
```

## 8. Các đường dẫn kiểm tra chức năng

| Chức năng | Đường dẫn |
|---|---|
| Trang chủ | http://localhost:3000/ |
| Danh sách sách | http://localhost:3000/books |
| Thêm sách | http://localhost:3000/books/add |
| Chi tiết sách | http://localhost:3000/books/1 |
| Sửa sách | http://localhost:3000/books/edit/1 |
| Tìm kiếm | http://localhost:3000/books?keyword=JavaScript |
| Kiểm tra lỗi 404 | http://localhost:3000/abc |

## 9. Hình ảnh minh chứng chạy trên localhost

Bổ sung ảnh chụp thực tế sau khi chạy ứng dụng:

| STT | Tên ảnh | Nội dung |
|---|---|---|
| 1 | 01-danh-sach-sach.png | Giao diện danh sách sách |
| 2 | 02-chi-tiet-sach.png | Giao diện chi tiết sách |
| 3 | 03-them-sach.png | Giao diện thêm sách |
| 4 | 04-sua-sach.png | Giao diện sửa sách |
| 5 | 05-xoa-sach.png | Kết quả xóa sách |
| 6 | 06-tim-kiem.png | Kết quả tìm kiếm |
| 7 | 07-kiem-tra-du-lieu.png | Kiểm tra dữ liệu không hợp lệ |
| 8 | 08-server-logs.png | Nhật ký hoạt động máy chủ |

## 10. Kiểm thử ứng dụng với 3 bạn học

Chia sẻ ứng dụng chạy trên localhost cho ít nhất 3 bạn học để kiểm thử.

| Người kiểm thử | Nội dung kiểm thử | Phản hồi |
|---|---|---|
| Bạn học thứ nhất | Thêm, sửa và xóa sách | Ghi nhận phản hồi thực tế |
| Bạn học thứ hai | Tìm kiếm và xem chi tiết sách | Ghi nhận phản hồi thực tế |
| Bạn học thứ ba | Kiểm tra dữ liệu và giao diện | Ghi nhận phản hồi thực tế |

### Cải tiến sản phẩm

Sau khi nhận phản hồi, tiến hành kiểm tra và điều chỉnh giao diện, màu sắc, bố cục, biểu mẫu nhập liệu và thông báo lỗi để ứng dụng dễ sử dụng hơn.

*Lưu ý: Bổ sung phản hồi thực tế của ba bạn học sau khi hoàn thành kiểm thử.*

## 11. Triển khai ứng dụng trên Free Hosting

Các bước triển khai:

1. Tạo repository trên GitHub.
2. Đưa mã nguồn thư mục Bt05 lên GitHub.
3. Đăng ký dịch vụ hosting hỗ trợ ứng dụng Node.js.
4. Kết nối hosting với repository GitHub.
5. Cấu hình lệnh cài đặt:

```bash
npm install
```

6. Cấu hình lệnh khởi động:

```bash
npm start
```

7. Tiến hành Deploy ứng dụng.
8. Truy cập đường link hosting để kiểm tra website.
9. Theo dõi Server Logs để kiểm tra hoạt động của ứng dụng.
10. Khi cập nhật mã nguồn trên GitHub, thực hiện triển khai lại để cập nhật phiên bản mới.

### Đường dẫn bàn giao

- GitHub Repository: Bổ sung đường dẫn repository thực tế.
- Website Hosting: Bổ sung đường dẫn sau khi Deploy thành công.

## 12. Kết luận

Qua bài thực hành, em đã xây dựng được website quản lý sách sử dụng Node.js và Express Framework theo mô hình MVC.

Ứng dụng đáp ứng các chức năng quản lý sách cơ bản gồm xem danh sách, xem chi tiết, thêm, sửa, xóa và tìm kiếm sách. Đồng thời, ứng dụng sử dụng Pug Template Engine để xây dựng giao diện, CSS để trang trí và Middleware để ghi nhật ký, xử lý lỗi.

Bài thực hành giúp em hiểu rõ hơn cách tổ chức mã nguồn theo mô hình MVC, xây dựng ứng dụng web bằng Express và triển khai ứng dụng trên môi trường hosting.
