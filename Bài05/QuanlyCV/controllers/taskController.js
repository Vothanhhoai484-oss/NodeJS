const Task = require('../models/taskModel');

// GET: Lay danh sach va loc cong viec
exports.getTasks = async(req, res) => {
    try {
        const filter = {};

        if (req.query.status) {
            filter.status = req.query.status;
        }

        if (req.query.priority) {
            filter.priority = req.query.priority;
        }

        const tasks = await Task.find(filter).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: tasks.length,
            data: tasks
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Loi lay danh sach cong viec',
            error: error.message
        });
    }
};

// GET: Xem chi tiet cong viec
exports.getTaskById = async(req, res) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({
                success: false,
                message: 'Khong tim thay cong viec'
            });
        }

        res.status(200).json({
            success: true,
            data: task
        });
    } catch (error) {
        if (error.name === 'CastError') {
            return res.status(400).json({
                success: false,
                message: 'ID cong viec khong hop le'
            });
        }

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// POST: Them cong viec
exports.createTask = async(req, res) => {
    try {
        const task = await Task.create(req.body);

        res.status(201).json({
            success: true,
            message: 'Them cong viec thanh cong',
            data: task
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: 'Du lieu khong hop le',
            error: error.message
        });
    }
};

// PUT: Cap nhat cong viec
exports.updateTask = async(req, res) => {
    try {
        const task = await Task.findByIdAndUpdate(
            req.params.id,
            req.body, {
                new: true,
                runValidators: true
            }
        );

        if (!task) {
            return res.status(404).json({
                success: false,
                message: 'Khong tim thay cong viec'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Cap nhat cong viec thanh cong',
            data: task
        });
    } catch (error) {
        if (error.name === 'CastError') {
            return res.status(400).json({
                success: false,
                message: 'ID cong viec khong hop le'
            });
        }

        res.status(400).json({
            success: false,
            message: 'Du lieu cap nhat khong hop le',
            error: error.message
        });
    }
};

// DELETE: Xoa cong viec
exports.deleteTask = async(req, res) => {
    try {
        const task = await Task.findByIdAndDelete(req.params.id);

        if (!task) {
            return res.status(404).json({
                success: false,
                message: 'Khong tim thay cong viec'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Xoa cong viec thanh cong'
        });
    } catch (error) {
        if (error.name === 'CastError') {
            return res.status(400).json({
                success: false,
                message: 'ID cong viec khong hop le'
            });
        }

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};