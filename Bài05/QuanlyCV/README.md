# MÔ TẢ BÀI 5: XÂY DỰNG ỨNG DỤNG WEB HƯỚNG MÁY CHỦ

## 1. Giới thiệu

Xây dựng ứng dụng API quản lý công việc hằng ngày bằng Node.js, Express.js và MongoDB. Ứng dụng giúp người dùng quản lý danh sách công việc một cách thuận tiện, hỗ trợ thêm mới, xem chi tiết, cập nhật, xóa và tìm kiếm công việc theo trạng thái hoặc mức độ ưu tiên.

## 2. Công nghệ sử dụng

- **Node.js:** Môi trường chạy JavaScript phía máy chủ.
- **Express.js:** Xây dựng hệ thống API.
- **MongoDB Atlas:** Lưu trữ dữ liệu công việc trực tuyến.
- **Mongoose:** Kết nối và thao tác với cơ sở dữ liệu MongoDB.
- **Postman:** Kiểm thử các API.
- **Visual Studio Code:** Viết và quản lý mã nguồn.

## 3. Chức năng chính

Mỗi công việc gồm các thông tin:
- Tiêu đề công việc.
- Mô tả công việc.
- Thời hạn hoàn thành.
- Mức độ ưu tiên: Thấp, trung bình, cao.
- Trạng thái: Chờ xử lý, đang thực hiện, đã hoàn thành.

Các chức năng của hệ thống:

1. Lấy danh sách tất cả công việc.
2. Xem thông tin chi tiết của một công việc.
3. Thêm công việc mới.
4. Cập nhật thông tin công việc.
5. Xóa công việc.
6. Lọc công việc theo trạng thái hoàn thành.
7. Lọc công việc theo mức độ ưu tiên cao.

## 4. Tổ chức mã nguồn

Dự án được tổ chức theo mô hình gồm ba thành phần chính:

- **Models:** Định nghĩa cấu trúc dữ liệu và làm việc với MongoDB.
- **Controllers:** Xử lý logic và các chức năng của API.
- **Routes:** Khai báo các đường dẫn API và kết nối đến Controller.

Ngoài ra, dự án có file cấu hình kết nối MongoDB, file `.env` lưu biến môi trường và file `app.js` khởi chạy máy chủ.

## 5. Kiểm thử

Sử dụng Postman để kiểm thử các API bằng phương thức GET, POST, PUT và DELETE.

Hệ thống sử dụng các mã trạng thái HTTP:
- 200: Yêu cầu thực hiện thành công.
- 201: Thêm công việc thành công.
- 400: Dữ liệu gửi lên không hợp lệ.
- 404: Không tìm thấy công việc.
- 500: Lỗi máy chủ.

## 6. Kết quả đạt được

Sau khi hoàn thành, ứng dụng có thể kết nối MongoDB Atlas, lưu trữ và quản lý công việc thông qua các API. Dữ liệu được trao đổi dưới định dạng JSON. Các chức năng thêm, xem, cập nhật, xóa và lọc công việc được xây dựng theo yêu cầu bài thực hành.

## 7. Kết luận

Qua bài thực hành, em đã hiểu cách xây dựng ứng dụng web hướng máy chủ bằng Node.js và Express.js, biết cách kết nối cơ sở dữ liệu MongoDB, tổ chức mã nguồn theo mô hình Models – Controllers – Routes và sử dụng Postman để kiểm thử API. Đây là nền tảng quan trọng để phát triển các ứng dụng quản lý dữ liệu trong thực tế.
