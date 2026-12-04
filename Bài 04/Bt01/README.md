# MÔ TẢ GIAO DIỆN VÀ KẾT QUẢ THỰC HIỆN

## 1. Trang chủ (Route `/`)

Trang chủ giới thiệu tổng quan về website cá nhân được xây dựng bằng Node.js và Express Framework.

- Hiển thị tiêu đề MY PERSONAL WEBSITE.
- Có thanh menu điều hướng gồm: Trang chủ, Giới thiệu, Kỹ năng, Sở thích và Liên hệ.
- Hiển thị lời chào và thông tin giới thiệu ngắn về bản thân.
- Có nút "Tìm hiểu về tôi" để chuyển đến trang giới thiệu.
- Giao diện sử dụng tông màu xanh và đen, thiết kế đơn giản, dễ sử dụng.

## 2. Trang giới thiệu (Route `/about`)

Trang giới thiệu cung cấp thông tin cơ bản về sinh viên:

- Họ và tên: Võ Thanh Hoài.
- Nghề nghiệp: Sinh viên.
- Trường: Cao đẳng Kỹ thuật Công nghệ Nha Trang.
- Lớp: CĐ-CNTT18A.
- Ngành: Công nghệ thông tin.
- Địa điểm: Nha Trang, Khánh Hòa.
- Mục tiêu: Không ngừng học hỏi, nâng cao kiến thức lập trình và phát triển bản thân.

## 3. Trang kỹ năng (Route `/skills`)

Trang kỹ năng trình bày các kiến thức và kỹ năng lập trình thông qua thanh tiến trình:

- HTML và CSS: 75%.
- JavaScript: 65%.
- Node.js và Express: 60%.
- React Native: 55%.

Các mức độ trên là tự đánh giá nhằm thể hiện khả năng và quá trình học tập của bản thân.

## 4. Trang sở thích (Route `/hobbies`)

Trang sở thích hiển thị bốn hoạt động cá nhân:

- Lập trình: Tìm hiểu công nghệ mới và thực hành xây dựng ứng dụng.
- Nghe nhạc: Thư giãn sau giờ học.
- Đọc sách: Học hỏi thêm kiến thức.
- Thể thao: Rèn luyện sức khỏe.

Các sở thích được trình bày bằng các thẻ nội dung có biểu tượng minh họa, bố cục dạng lưới.

## 5. Trang liên hệ (Route `/contact`)

Trang liên hệ hiển thị thông tin cá nhân và lời cảm ơn khách truy cập:

- Họ và tên: Võ Thanh Hoài.
- Email: Bổ sung email cá nhân.
- Địa chỉ: Nha Trang, Khánh Hòa.

Trang giúp người truy cập có thể tham khảo thông tin và kết nối với chủ website.

## 6. Kết quả thực hiện

Ứng dụng đã chạy thành công trên máy tính cá nhân thông qua địa chỉ:

`http://localhost:3000`

Các chức năng đã thực hiện:

- Khởi tạo dự án Node.js.
- Cài đặt và sử dụng Express Framework.
- Xây dựng 5 Route: `/`, `/about`, `/skills`, `/hobbies`, `/contact`.
- Tạo menu điều hướng giữa các trang.
- Thiết kế giao diện bằng HTML và CSS.
- Sử dụng middleware `express.static()` để phục vụ tệp CSS.
- Sử dụng `res.send()` để trả về nội dung HTML.
- Xử lý đường dẫn không tồn tại bằng HTTP 404.

**Kết luận:** Website giới thiệu bản thân đã được xây dựng và kiểm tra thành công trên localhost. Các trang hiển thị đúng nội dung, menu điều hướng hoạt động và giao diện được thiết kế thống nhất.

## 7. Hình ảnh minh chứng

Đính kèm các ảnh chụp màn hình tương ứng:

- `images/trang-chu.png`: Giao diện trang chủ.
- `images/gioi-thieu.png`: Giao diện trang giới thiệu.
- `images/ky-nang.png`: Giao diện trang kỹ năng.
- `images/so-thich.png`: Giao diện trang sở thích.
- `images/lien-he.png`: Giao diện trang liên hệ.

## 8. Triển khai trên hosting miễn phí

Phần triển khai hosting sẽ được bổ sung sau khi lựa chọn dịch vụ hosting hỗ trợ Node.js, thực hiện deploy và kiểm tra ứng dụng bằng đường link trực tuyến.

- Tên dịch vụ hosting: Chưa triển khai.
- Đường link ứng dụng: Bổ sung sau khi deploy thành công.
