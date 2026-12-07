# BÀI 4 – BT04: XÂY DỰNG ỨNG DỤNG TÍNH ĐIỂM TRUNG BÌNH HỌC TẬP BẰNG EXPRESS

## 1. Giới thiệu

Ứng dụng tính điểm trung bình học tập được xây dựng bằng nền tảng Node.js và Express Framework, sử dụng Pug Template Engine để thiết kế giao diện.

Ứng dụng cho phép người dùng nhập thông tin sinh viên gồm họ tên, điểm thường xuyên, điểm giữa kỳ và điểm cuối kỳ. Sau khi gửi biểu mẫu, hệ thống tiếp nhận dữ liệu bằng phương thức POST, kiểm tra tính hợp lệ của dữ liệu, tính điểm trung bình theo trọng số và hiển thị kết quả xếp loại học tập.

Mục tiêu của bài thực hành là giúp sinh viên hiểu cách xây dựng giao diện bằng Pug, xử lý biểu mẫu HTML, sử dụng phương thức POST, tính toán dữ liệu và xây dựng Middleware xử lý lỗi trong Express.

## 2. Chức năng của ứng dụng

### 2.1. Nhập thông tin sinh viên

Ứng dụng cung cấp biểu mẫu nhập các thông tin:

- Họ và tên sinh viên.
- Điểm thường xuyên (trọng số 20%).
- Điểm giữa kỳ (trọng số 30%).
- Điểm cuối kỳ (trọng số 50%).

### 2.2. Tiếp nhận dữ liệu bằng phương thức POST

Khi người dùng nhấn nút Tính điểm, biểu mẫu gửi dữ liệu đến máy chủ thông qua phương thức POST với đường dẫn `/calculate`.

Express tiếp nhận và xử lý dữ liệu được gửi từ biểu mẫu.

### 2.3. Tính điểm trung bình

Hệ thống tính điểm trung bình theo trọng số:

**Điểm trung bình = Điểm thường xuyên × 20% + Điểm giữa kỳ × 30% + Điểm cuối kỳ × 50%.**

Kết quả được làm tròn và hiển thị với hai chữ số thập phân.

### 2.4. Xếp loại học tập

Sau khi tính điểm trung bình, hệ thống tự động xếp loại:

| Điểm trung bình | Xếp loại |
|---|---|
| Từ 8.5 đến 10 | Giỏi |
| Từ 7 đến dưới 8.5 | Khá |
| Từ 5 đến dưới 7 | Trung bình |
| Từ 3.5 đến dưới 5 | Yếu |
| Dưới 3.5 | Kém |

### 2.5. Kiểm tra dữ liệu đầu vào

Ứng dụng thực hiện kiểm tra dữ liệu trước khi tính điểm:

- Họ tên không được để trống.
- Điểm phải là dữ liệu số hợp lệ.
- Điểm thường xuyên phải nằm trong khoảng từ 0 đến 10.
- Điểm giữa kỳ phải nằm trong khoảng từ 0 đến 10.
- Điểm cuối kỳ phải nằm trong khoảng từ 0 đến 10.

Nếu dữ liệu không hợp lệ, hệ thống hiển thị thông báo lỗi và yêu cầu người dùng kiểm tra lại.

### 2.6. Middleware xử lý lỗi

Ứng dụng xây dựng Middleware xử lý lỗi tập trung để tiếp nhận và xử lý các lỗi phát sinh trong quá trình hoạt động.

Hệ thống hỗ trợ hiển thị thông báo lỗi khi xảy ra sự cố và xử lý trường hợp người dùng truy cập đường dẫn không tồn tại bằng trạng thái HTTP 404.

## 3. Công nghệ sử dụng

| Công nghệ | Vai trò |
|---|---|
| Node.js | Môi trường chạy JavaScript phía máy chủ |
| Express.js | Xây dựng máy chủ và xử lý yêu cầu HTTP |
| Pug | Thiết kế giao diện và hiển thị dữ liệu |
| HTML | Xây dựng cấu trúc biểu mẫu |
| CSS | Thiết kế giao diện và định dạng trang web |
| JavaScript | Xử lý dữ liệu và tính điểm trung bình |
| HTTP POST | Gửi thông tin biểu mẫu đến máy chủ |

## 4. Quy trình hoạt động của ứng dụng

1. Người dùng truy cập trang chủ của ứng dụng.
2. Hệ thống hiển thị biểu mẫu nhập thông tin sinh viên.
3. Người dùng nhập họ tên, điểm thường xuyên, điểm giữa kỳ và điểm cuối kỳ.
4. Người dùng nhấn nút Tính điểm.
5. Trình duyệt gửi dữ liệu đến máy chủ bằng phương thức POST.
6. Express tiếp nhận dữ liệu và kiểm tra tính hợp lệ.
7. Nếu dữ liệu không hợp lệ, hệ thống hiển thị thông báo lỗi.
8. Nếu dữ liệu hợp lệ, hệ thống tính điểm trung bình theo trọng số 20%, 30% và 50%.
9. Hệ thống xác định xếp loại học tập dựa trên điểm trung bình.
10. Pug hiển thị kết quả gồm thông tin sinh viên, các điểm thành phần, điểm trung bình và xếp loại.

## 5. Kết quả đạt được

Sau khi hoàn thành bài thực hành, ứng dụng có thể:

- Hiển thị biểu mẫu nhập thông tin sinh viên.
- Tiếp nhận dữ liệu bằng phương thức POST.
- Kiểm tra dữ liệu đầu vào.
- Tính điểm trung bình theo trọng số.
- Tự động xếp loại học tập.
- Hiển thị kết quả bằng giao diện Pug.
- Xử lý lỗi thông qua Middleware của Express.

Thông qua bài thực hành, sinh viên hiểu rõ hơn cách xây dựng ứng dụng web bằng Express Framework và cách kết hợp Pug để tạo giao diện động.
