const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Cau hinh Pug
app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Ghi log cac yeu cau
app.use((req, res, next) => {
    console.log(req.method, req.url);
    next();
});

// Trang chu
app.get('/', (req, res) => {
    res.render('home', {
        title: 'Bai 4 - Express Framework'
    });
});

// Route To-Do List
app.use('/todo', require('./routes/todoRoutes'));

// Route Quan ly san pham
app.use('/products', require('./routes/productRoutes'));

// Xu ly trang khong ton tai
app.use((req, res) => {
    res.status(404).render('error', {
        title: 'Loi 404',
        status: 404,
        message: 'Duong dan khong ton tai!'
    });
});

// Xu ly loi may chu
app.use((err, req, res, next) => {
    console.error(err.stack);

    res.status(err.status || 500).render('error', {
        title: 'Loi may chu',
        status: err.status || 500,
        message: err.message || 'Da xay ra loi!'
    });
});

// Khoi dong server
app.listen(PORT, () => {
    console.log(`Server dang chay tai http://localhost:${PORT}`);
});