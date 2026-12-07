const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Mã truy cập quản trị giả lập
const ADMIN_CODE = '123456';

// Biến đếm số lượng yêu cầu
let requestCount = 0;

// Middleware đọc dữ liệu form
app.use(express.urlencoded({ extended: true }));

// Middleware 1: Ghi nhật ký truy cập
app.use((req, res, next) => {
    const time = new Date().toLocaleString('vi-VN');

    console.log(
        `[${time}] ${req.method} ${req.originalUrl}`
    );

    next();
});

// Middleware 2: Đếm số lượng yêu cầu
app.use((req, res, next) => {
    requestCount++;

    console.log(`Tong so yeu cau: ${requestCount}`);

    next();
});

// Middleware phục vụ file CSS
app.use(express.static(path.join(__dirname, 'public')));

// Hàm tạo giao diện chung
function renderPage(title, content) {
    return `
    <!DOCTYPE html>
    <html lang="vi">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>${title}</title>
        <link rel="stylesheet" href="/styles.css">
    </head>
    <body>

        <header>
            <h1>EXPRESS MIDDLEWARE</h1>
            <p>Ứng dụng thực hành Node.js - Express Framework</p>
        </header>

        <nav>
            <a href="/">Trang chủ</a>
            <a href="/news">Tin tức</a>
            <a href="/admin">Quản trị</a>
            <a href="/stats">Thống kê</a>
        </nav>

        <main>
            ${content}
        </main>

        <footer>
            <p>© 2026 - EXPRESS FRAMEWORK</p>
            <p>Bài thực hành Middleware và kiểm soát truy cập</p>
        </footer>

    </body>
    </html>
    `;
}

// Trang chủ /
app.get('/', (req, res) => {
    res.status(200).send(renderPage(
        'Trang chủ',
        `
        <section class="hero">
            <h2>Chào mừng đến với Express Middleware</h2>
            <p>
                Xây dựng ứng dụng web với Node.js và Express Framework.
            </p>
            <a class="btn" href="/news">Xem tin tức</a>
        </section>

        <section class="card">
            <h2>Giới thiệu ứng dụng</h2>
            <p>
                Ứng dụng thực hành sử dụng Middleware để ghi nhật ký,
                đếm số lượng yêu cầu và kiểm soát quyền truy cập.
            </p>
        </section>

        <div class="grid">
            <div class="card">
                <h3>Ghi nhật ký</h3>
                <p>Lưu thời gian, phương thức và đường dẫn truy cập.</p>
            </div>

            <div class="card">
                <h3>Đếm yêu cầu</h3>
                <p>Theo dõi số lượng yêu cầu gửi đến máy chủ.</p>
            </div>

            <div class="card">
                <h3>Kiểm soát truy cập</h3>
                <p>Bảo vệ trang quản trị bằng mã truy cập giả lập.</p>
            </div>
        </div>
        `
    ));
});

// Trang tin tức /news
app.get('/news', (req, res) => {
    res.status(200).send(renderPage(
        'Tin tức',
        `
        <h2 class="page-title">TIN TỨC CÔNG NGHỆ</h2>

        <section class="card">
            <h3>Node.js là gì?</h3>
            <p>
                Node.js là môi trường thực thi JavaScript
                phía máy chủ, giúp xây dựng ứng dụng web.
            </p>
        </section>

        <section class="card">
            <h3>Express Framework</h3>
            <p>
                Express là framework của Node.js giúp xây dựng
                các ứng dụng web và API nhanh chóng.
            </p>
        </section>

        <section class="card">
            <h3>Middleware trong Express</h3>
            <p>
                Middleware là các hàm xử lý yêu cầu,
                phản hồi và chuyển tiếp trong ứng dụng Express.
            </p>
        </section>
        `
    ));
});

// Trang quản trị /admin
app.get('/admin', (req, res) => {
    const code = req.query.code;

    // Chưa nhập mã
    if (!code) {
        return res.status(200).send(renderPage(
            'Đăng nhập quản trị',
            `
            <section class="login-box">
                <h2>ĐĂNG NHẬP QUẢN TRỊ</h2>
                <p>Vui lòng nhập mã truy cập để tiếp tục.</p>

                <form action="/admin" method="GET">
                    <input
                        type="password"
                        name="code"
                        placeholder="Nhập mã truy cập"
                        required
                    >

                    <button type="submit">Đăng nhập</button>
                </form>
            </section>
            `
        ));
    }

    // Mã truy cập không chính xác
    if (code !== ADMIN_CODE) {
        return res.status(403).send(renderPage(
            '403 Forbidden',
            `
            <section class="card error">
                <h1>403</h1>
                <h2>TRUY CẬP BỊ TỪ CHỐI</h2>
                <p>Mã truy cập không chính xác.</p>
                <a class="btn" href="/admin">Thử lại</a>
            </section>
            `
        ));
    }

    // Mã truy cập chính xác
    res.status(200).send(renderPage(
        'Quản trị',
        `
        <section class="card success">
            <h1>ĐĂNG NHẬP THÀNH CÔNG</h1>
            <h2>TRANG QUẢN TRỊ</h2>
            <p>Bạn đã truy cập trang quản trị thành công.</p>
            <p>Quyền truy cập hợp lệ!</p>
            <a class="btn" href="/stats">Xem thống kê</a>
        </section>
        `
    ));
});

// Trang thống kê /stats
app.get('/stats', (req, res) => {
    res.status(200).send(renderPage(
        'Thống kê',
        `
        <h2 class="page-title">THỐNG KÊ HỆ THỐNG</h2>

        <section class="stats-box">
            <p>Tổng số yêu cầu máy chủ đã nhận</p>
            <h1>${requestCount}</h1>
            <p>Requests</p>
        </section>

        <section class="card">
            <h3>Thông tin Middleware</h3>
            <p>Middleware ghi nhật ký: Đang hoạt động.</p>
            <p>Middleware đếm yêu cầu: Đang hoạt động.</p>
        </section>
        `
    ));
});

// Xử lý đường dẫn không tồn tại: HTTP 404
app.use((req, res) => {
    res.status(404).send(renderPage(
        '404 Not Found',
        `
        <section class="card error">
            <h1>404</h1>
            <h2>KHÔNG TÌM THẤY TRANG</h2>
            <p>Đường dẫn bạn truy cập không tồn tại.</p>
            <a class="btn" href="/">Quay về trang chủ</a>
        </section>
        `
    ));
});

// Khởi động máy chủ
app.listen(PORT, () => {
    console.log('===================================');
    console.log(' EXPRESS MIDDLEWARE - BT03');
    console.log(` Server dang chay tai http://localhost:${PORT}`);
    console.log('===================================');
});