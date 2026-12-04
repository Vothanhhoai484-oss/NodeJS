const todoModel = require('../models/todoModel');

// Hien thi danh sach cong viec
exports.index = (req, res) => {
    res.render('todo/index', {
        title: 'Danh sach cong viec',
        tasks: todoModel.getAll(),
        error: req.query.error || null
    });
};

// Them cong viec
exports.add = (req, res, next) => {
    try {
        const title = (req.body.title || '').trim();

        if (!title) {
            return res.redirect('/todo?error=Vui+long+nhap+cong+viec');
        }

        todoModel.add(title);
        res.redirect('/todo');
    } catch (err) {
        next(err);
    }
};

// Danh dau hoan thanh
exports.toggle = (req, res, next) => {
    try {
        const result = todoModel.toggle(req.params.id);

        if (!result) {
            const err = new Error('Khong tim thay cong viec!');
            err.status = 404;
            return next(err);
        }

        res.redirect('/todo');
    } catch (err) {
        next(err);
    }
};

// Xoa cong viec
exports.delete = (req, res, next) => {
    try {
        const result = todoModel.delete(req.params.id);

        if (!result) {
            const err = new Error('Khong tim thay cong viec!');
            err.status = 404;
            return next(err);
        }

        res.redirect('/todo');
    } catch (err) {
        next(err);
    }
};