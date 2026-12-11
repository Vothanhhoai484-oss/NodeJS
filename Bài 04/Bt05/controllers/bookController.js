const Book = require('../models/bookModel');

function validateBook(data) {
    const errors = [];

    if (!data.code || !data.code.trim()) {
        errors.push('Mã sách không được để trống.');
    }

    if (!data.name || !data.name.trim()) {
        errors.push('Tên sách không được để trống.');
    }

    if (!data.author || !data.author.trim()) {
        errors.push('Tác giả không được để trống.');
    }

    if (!data.category || !data.category.trim()) {
        errors.push('Thể loại không được để trống.');
    }

    const year = Number(data.year);
    const currentYear = new Date().getFullYear();

    if (
        data.year === '' ||
        !Number.isInteger(year) ||
        year < 1 ||
        year > currentYear
    ) {
        errors.push(`Năm xuất bản phải từ 1 đến ${currentYear}.`);
    }

    const quantity = Number(data.quantity);

    if (
        data.quantity === '' ||
        !Number.isInteger(quantity) ||
        quantity < 0
    ) {
        errors.push('Số lượng phải là số nguyên không âm.');
    }

    return errors;
}

function renderForm(res, options) {
    return res.status(options.status || 200).render('form', {
        title: options.title,
        heading: options.heading,
        action: options.action,
        book: options.book,
        errors: options.errors || []
    });
}

// Danh sách và tìm kiếm
exports.index = (req, res, next) => {
    try {
        const keyword = req.query.keyword || '';

        res.render('books', {
            title: 'Quản lý sách',
            books: Book.search(keyword),
            keyword,
            message: req.query.message || ''
        });
    } catch (error) {
        next(error);
    }
};

// Chi tiết sách
exports.detail = (req, res, next) => {
    try {
        const book = Book.findById(req.params.id);

        if (!book) {
            const error = new Error('Không tìm thấy sách.');
            error.status = 404;
            throw error;
        }

        res.render('detail', {
            title: 'Chi tiết sách',
            book
        });
    } catch (error) {
        next(error);
    }
};

// Form thêm
exports.createForm = (req, res) => {
    renderForm(res, {
        title: 'Thêm sách',
        heading: 'THÊM SÁCH MỚI',
        action: '/books/add',
        book: {}
    });
};

// Xử lý thêm sách
exports.create = (req, res, next) => {
    try {
        const errors = validateBook(req.body);

        if (errors.length) {
            return renderForm(res, {
                title: 'Thêm sách',
                heading: 'THÊM SÁCH MỚI',
                action: '/books/add',
                book: req.body,
                errors,
                status: 400
            });
        }

        const code = req.body.code.trim();

        if (Book.findByCode(code)) {
            return renderForm(res, {
                title: 'Thêm sách',
                heading: 'THÊM SÁCH MỚI',
                action: '/books/add',
                book: req.body,
                errors: ['Mã sách đã tồn tại.'],
                status: 400
            });
        }

        Book.add({
            code,
            name: req.body.name.trim(),
            author: req.body.author.trim(),
            category: req.body.category.trim(),
            year: Number(req.body.year),
            quantity: Number(req.body.quantity)
        });

        res.redirect('/books?message=Thêm sách thành công');
    } catch (error) {
        next(error);
    }
};

// Form sửa
exports.editForm = (req, res, next) => {
    try {
        const book = Book.findById(req.params.id);

        if (!book) {
            const error = new Error('Không tìm thấy sách.');
            error.status = 404;
            throw error;
        }

        renderForm(res, {
            title: 'Sửa sách',
            heading: 'CẬP NHẬT THÔNG TIN SÁCH',
            action: `/books/edit/${book.id}`,
            book
        });
    } catch (error) {
        next(error);
    }
};

// Cập nhật sách
exports.update = (req, res, next) => {
    try {
        const id = Number(req.params.id);
        const currentBook = Book.findById(id);

        if (!currentBook) {
            const error = new Error('Không tìm thấy sách.');
            error.status = 404;
            throw error;
        }

        const errors = validateBook(req.body);

        if (errors.length) {
            return renderForm(res, {
                title: 'Sửa sách',
                heading: 'CẬP NHẬT THÔNG TIN SÁCH',
                action: `/books/edit/${id}`,
                book: {...req.body, id },
                errors,
                status: 400
            });
        }

        const code = req.body.code.trim();
        const duplicate = Book.findByCode(code);

        if (duplicate && duplicate.id !== id) {
            return renderForm(res, {
                title: 'Sửa sách',
                heading: 'CẬP NHẬT THÔNG TIN SÁCH',
                action: `/books/edit/${id}`,
                book: {...req.body, id },
                errors: ['Mã sách đã được sử dụng.'],
                status: 400
            });
        }

        Book.update(id, {
            code,
            name: req.body.name.trim(),
            author: req.body.author.trim(),
            category: req.body.category.trim(),
            year: Number(req.body.year),
            quantity: Number(req.body.quantity)
        });

        res.redirect('/books?message=Cập nhật sách thành công');
    } catch (error) {
        next(error);
    }
};

// Xóa sách
exports.delete = (req, res, next) => {
    try {
        const deleted = Book.remove(req.params.id);

        if (!deleted) {
            const error = new Error('Không tìm thấy sách cần xóa.');
            error.status = 404;
            throw error;
        }

        res.redirect('/books?message=Xóa sách thành công');
    } catch (error) {
        next(error);
    }
};