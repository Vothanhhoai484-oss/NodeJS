# BÀI 4 – BT02: XÂY DỰNG ỨNG DỤNG QUẢN LÝ SẢN PHẨM BẰNG EXPRESS

## 1. Giới thiệu bài thực hành

Bài thực hành xây dựng ứng dụng quản lý và tra cứu sản phẩm sử dụng Node.js và Express Framework.

Ứng dụng sử dụng mảng dữ liệu có sẵn để lưu trữ thông tin ít nhất 10 sản phẩm. Mỗi sản phẩm gồm mã sản phẩm, tên sản phẩm, giá bán và danh mục.

Giao diện được thiết kế bằng HTML và CSS, hỗ trợ người dùng xem danh sách, tra cứu chi tiết, tìm kiếm và lọc sản phẩm theo giá.

## 2. Các chức năng chính

- **Hiển thị danh sách sản phẩm:** Truy cập `/products` để xem danh sách 10 sản phẩm.
- **Xem chi tiết sản phẩm:** Truy cập `/products/:id` để xem thông tin của sản phẩm theo mã.
- **Tìm kiếm sản phẩm:** Truy cập `/search?name=...` để tìm sản phẩm theo tên.
- **Lọc sản phẩm theo giá:** Truy cập `/filter?maxPrice=...` để hiển thị sản phẩm có giá nhỏ hơn hoặc bằng mức giá đã nhập.
- **Xử lý lỗi:** Khi không tìm thấy sản phẩm hoặc đường dẫn không tồn tại, ứng dụng hiển thị thông báo phù hợp và mã HTTP 404.

## 3. Công nghệ sử dụng

- Node.js: Môi trường chạy JavaScript phía máy chủ.
- Express Framework: Xây dựng máy chủ và định nghĩa các tuyến đường (Route).
- HTML: Xây dựng cấu trúc giao diện.
- CSS: Thiết kế và định dạng giao diện.
- npm: Quản lý thư viện và các gói phụ thuộc.

## 4. Các bước thực hiện trên máy cá nhân

### Bước 1: Khởi tạo dự án

Tạo thư mục `Bt02` trong `Bai04`, mở Terminal tại thư mục dự án và khởi tạo Node.js:

```bash
npm init -y
```

### Bước 2: Cài đặt Express

```bash
npm install express
```

### Bước 3: Xây dựng mã nguồn

Tạo các tập tin:

- `app.js`: Khởi tạo Express, khai báo mảng dữ liệu và xây dựng các Route.
- `public/styles.css`: Thiết kế giao diện website.
- `package.json`: Quản lý thông tin dự án và lệnh chạy ứng dụng.

### Bước 4: Khởi động ứng dụng

```bash
npm start
```

Khi máy chủ khởi động thành công, Terminal hiển thị:

```text
Server đang chạy tại http://localhost:3000
```

### Bước 5: Kiểm tra các chức năng

| Chức năng | Đường dẫn kiểm tra |
|---|---|
| Trang chủ | `http://localhost:3000/` |
| Danh sách sản phẩm | `http://localhost:3000/products` |
| Chi tiết sản phẩm | `http://localhost:3000/products/1` |
| Tìm kiếm iPhone | `http://localhost:3000/search?name=iPhone` |
| Lọc sản phẩm dưới 10 triệu | `http://localhost:3000/filter?maxPrice=10000000` |
| Kiểm tra sản phẩm không tồn tại | `http://localhost:3000/products/999` |

### Bước 6: Kết quả thực hiện

Ứng dụng được chạy trên máy cá nhân thông qua địa chỉ `http://localhost:3000`.

Các chức năng hiển thị danh sách sản phẩm, xem chi tiết, tìm kiếm theo tên, lọc theo giá và xử lý trường hợp không tìm thấy sản phẩm được xây dựng trong ứng dụng.

**Hình ảnh minh chứng:**

Bổ sung ảnh chụp màn hình các nội dung sau:

1. Giao diện trang chủ.
2. Danh sách 10 sản phẩm.
3. Trang chi tiết sản phẩm.
4. Kết quả tìm kiếm sản phẩm.
5. Kết quả lọc sản phẩm theo giá.
6. Thông báo khi không tìm thấy sản phẩm.

## 5. Triển khai ứng dụng trên dịch vụ hosting miễn phí

Có thể khảo sát các dịch vụ hosting có hỗ trợ triển khai ứng dụng Node.js:

- Render.
- Railway.
- Koyeb.

Chọn một dịch vụ phù hợp để triển khai ứng dụng. Khi triển khai cần cấu hình lệnh chạy ứng dụng là `npm start` và sử dụng cổng do hosting cung cấp thông qua biến môi trường `PORT`.

**Thông tin triển khai:**

- Dịch vụ hosting: [Điền tên dịch vụ đã chọn]
- Repository GitHub: [Điền đường dẫn repository Bt02]
- Đường dẫn ứng dụng sau triển khai: [Điền URL ứng dụng thực tế]
- Trạng thái: [Cập nhật sau khi triển khai thành công]

**Lưu ý:** Chỉ ghi triển khai thành công và điền URL sau khi đã kiểm tra ứng dụng hoạt động trên hosting.

## 6. Kết luận

Qua bài thực hành, em đã tìm hiểu cách sử dụng Node.js và Express Framework để xây dựng ứng dụng web. Em đã thực hiện khai báo dữ liệu sản phẩm, xây dựng các Route, xử lý tham số URL, tìm kiếm, lọc dữ liệu và xử lý lỗi 404.

Bài thực hành giúp củng cố kiến thức về lập trình phía máy chủ và cách xây dựng ứng dụng web bằng Express Framework.
