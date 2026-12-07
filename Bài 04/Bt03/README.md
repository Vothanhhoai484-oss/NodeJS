
# BÀI 4 - BT03: MIDDLEWARE VÀ KIỂM SOÁT TRUY CẬP EXPRESS

## 1. Giới thiệu

Xây dựng ứng dụng web bằng Express Framework.
Thực hành Middleware ghi nhật ký, đếm số lượng yêu cầu
và kiểm soát truy cập trang quản trị.

## 2. Chức năng

- Xây dựng trang chủ `/`.
- Xây dựng trang tin tức `/news`.
- Xây dựng trang quản trị `/admin`.
- Xây dựng trang thống kê `/stats`.
- Middleware ghi nhật ký truy cập.
- Middleware đếm số lượng yêu cầu.
- Kiểm soát truy cập bằng mã giả lập.
- Xử lý HTTP 200, 403 và 404.

Mã truy cập: `123456`.

## 3. Công nghệ

- Node.js
- Express.js
- JavaScript
- HTML
- CSS

## 4. Cấu trúc thư mục

```text
Bt03/
├── app.js
├── package.json
├── package-lock.json
├── public/
│   └── styles.css
├── screenshots/
└── README.md
```

## 5. Các lệnh thực hiện

Khởi tạo dự án:

```bash
npm init -y
```

Cài đặt Express:

```bash
npm install express
```

Khởi chạy ứng dụng:

```bash
npm start
```

Địa chỉ chạy ứng dụng:

http://localhost:3000

## 6. Kiểm tra kết quả

| Đường dẫn | Trạng thái |
|---|---|
| / | 200 |
| /news | 200 |
| /admin | 200 |
| /admin?code=123456 | 200 |
| /admin?code=111111 | 403 |
| /stats | 200 |
| /abc | 404 |

## 7. Hình ảnh kết quả localhost

### Trang chủ
![Trang chủ](screenshots/01-trang-chu.png)

### Trang tin tức
![Tin tức](screenshots/02-trang-news.png)

### Trang quản trị
![Quản trị](screenshots/03-trang-admin.png)

### Đăng nhập thành công
![Mã đúng](screenshots/04-admin-ma-dung.png)

### Mã truy cập sai
![Mã sai](screenshots/05-admin-ma-sai.png)

### Trang thống kê
![Thống kê](screenshots/06-trang-stats.png)

### Trang lỗi 404
![404](screenshots/07-loi-404.png)

### Server Logs
![Server Logs](screenshots/08-server-logs.png)

## 8. Triển khai trên Free Hosting

Các bước thực hiện:

1. Tạo tài khoản tại dịch vụ hosting hỗ trợ Node.js.
2. Đưa mã nguồn lên GitHub.
3. Kết nối repository GitHub với hosting.
4. Chọn thư mục dự án Bt03.
5. Cấu hình Build Command: `npm install`.
6. Cấu hình Start Command: `npm start`.
7. Nhấn Deploy.
8. Mở đường link ứng dụng được cấp.
9. Kiểm tra các trang và xem Server Logs.

### Link ứng dụng đã triển khai

Cập nhật URL thực tế sau khi Deploy thành công.

CHƯA TRIỂN KHAI.

## 9. Kết luận

Qua bài thực hành, em đã biết cách sử dụng Express Framework,
xây dựng Middleware ghi nhật ký, đếm yêu cầu,
kiểm soát truy cập và xử lý các trạng thái HTTP.
