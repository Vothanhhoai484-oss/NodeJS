const express = require('express');
const path = require('path');

const bookRoutes = require('./routes/bookRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Cấu hình Pug
app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

// Đọc dữ liệu form
app.use(express.urlencoded({ extended: true }));

// Middleware ghi nhật ký truy cập
app.use((req, res, next) => {
    const time = new Date().toLocaleString('vi-VN');

    console.log(
        `[${time}] ${req.method} ${req.originalUrl}`
    );

    next();
});

// Phục vụ CSS và tài nguyên tĩnh
app.use(express.static(path.join(__dirname, 'public')));

// Trang chủ
app.get('/', (req, res) => {
    res.redirect('/books');
});

// Quản lý sách
app.use('/books', bookRoutes);

// Xử lý trang không tồn tại
app.use((req, res, next) => {
    const error = new Error('Trang bạn yêu cầu không tồn tại!');
    error.status = 404;
    next(error);
});

// Middleware xử lý lỗi
app.use((err, req, res, next) => {
    console.error(err.stack);

    const status = err.status || 500;

    res.status(status).render('error', {
        title: 'Thông báo lỗi',
        statusCode: status,
        message: status === 500 ?
            'Máy chủ đang gặp sự cố. Vui lòng thử lại!' : err.message
    });
});

// Khởi động server
app.listen(PORT, () => {
    console.log('====================================');
    console.log('       WEBSITE QUAN LY SACH');
    console.log('====================================');
    console.log(`Server dang chay: http://localhost:${PORT}`);
    console.log('====================================');
});