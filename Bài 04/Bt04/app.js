const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Cấu hình Pug
app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

// Middleware đọc dữ liệu từ biểu mẫu POST
app.use(express.urlencoded({ extended: true }));

// Middleware phục vụ file CSS
app.use(express.static(path.join(__dirname, 'public')));

// Trang chủ: hiển thị biểu mẫu nhập điểm
app.get('/', (req, res) => {
    res.status(200).render('index', {
        title: 'Tính điểm trung bình',
        student: {
            name: '',
            regular: '',
            midterm: '',
            final: ''
        },
        errors: []
    });
});

// Xử lý biểu mẫu POST và tính điểm
app.post('/calculate', (req, res, next) => {
    try {
        const { name, regular, midterm, final } = req.body;

        const errors = [];

        // Kiểm tra họ tên
        if (!name || !name.trim()) {
            errors.push('Vui lòng nhập họ tên sinh viên.');
        }

        // Chuyển dữ liệu điểm sang kiểu số
        const regularScore = Number(regular);
        const midtermScore = Number(midterm);
        const finalScore = Number(final);

        // Kiểm tra điểm thường xuyên
        if (
            regular === '' ||
            !Number.isFinite(regularScore) ||
            regularScore < 0 ||
            regularScore > 10
        ) {
            errors.push('Điểm thường xuyên phải từ 0 đến 10.');
        }

        // Kiểm tra điểm giữa kỳ
        if (
            midterm === '' ||
            !Number.isFinite(midtermScore) ||
            midtermScore < 0 ||
            midtermScore > 10
        ) {
            errors.push('Điểm giữa kỳ phải từ 0 đến 10.');
        }

        // Kiểm tra điểm cuối kỳ
        if (
            final === '' ||
            !Number.isFinite(finalScore) ||
            finalScore < 0 ||
            finalScore > 10
        ) {
            errors.push('Điểm cuối kỳ phải từ 0 đến 10.');
        }

        // Nếu dữ liệu không hợp lệ
        if (errors.length > 0) {
            return res.status(400).render('index', {
                title: 'Kiểm tra dữ liệu',
                student: {
                    name: name || '',
                    regular: regular || '',
                    midterm: midterm || '',
                    final: final || ''
                },
                errors
            });
        }

        // Tính điểm trung bình theo trọng số
        const average =
            regularScore * 0.2 +
            midtermScore * 0.3 +
            finalScore * 0.5;

        // Xếp loại học tập
        let classification;

        if (average >= 8.5) {
            classification = 'Giỏi';
        } else if (average >= 8) {
            classification = 'Khá';
        } else if (average >= 6) {
            classification = 'Trung bình';
        } else if (average >= 4.5) {
            classification = 'Yếu';
        } else {
            classification = 'Kém';
        }

        // Hiển thị kết quả
        res.status(200).render('result', {
            title: 'Kết quả học tập',
            name: name.trim(),
            regular: regularScore,
            midterm: midtermScore,
            final: finalScore,
            average: average.toFixed(2),
            classification
        });

    } catch (error) {
        next(error);
    }
});

// Xử lý đường dẫn không tồn tại
app.use((req, res, next) => {
    const error = new Error('Không tìm thấy trang bạn yêu cầu.');
    error.status = 404;
    next(error);
});

// Middleware xử lý lỗi tập trung
app.use((err, req, res, next) => {
    console.error(err.stack);

    const statusCode = err.status || 500;

    res.status(statusCode).render('error', {
        title: 'Có lỗi xảy ra',
        statusCode,
        message: statusCode === 500 ?
            'Máy chủ đang gặp sự cố. Vui lòng thử lại sau.' : err.message
    });
});

// Khởi động máy chủ
app.listen(PORT, () => {
    console.log('===================================');
    console.log(' UNG DUNG TINH DIEM - BT04');
    console.log(` Server dang chay tai http://localhost:${PORT}`);
    console.log('===================================');
});