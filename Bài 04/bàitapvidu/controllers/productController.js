const productModel = require('../models/productModel');

// Kiem tra du lieu san pham
function validate(data) {
    const name = (data.name || '').trim();
    const price = Number(data.price);

    if (!name) {
        return 'Ten san pham khong duoc de trong!';
    }

    if (
        data.price === '' ||
        !Number.isFinite(price) ||
        price <= 0
    ) {
        return 'Gia san pham phai lon hon 0!';
    }

    return null;
}

// Hien thi danh sach san pham
exports.index = (req, res) => {
    res.render('products/index', {
        title: 'Quan ly san pham',
        products: productModel.getAll(),
        error: null
    });
};

// Them san pham
exports.add = (req, res, next) => {
    try {
        const error = validate(req.body);

        if (error) {
            return res.status(400).render('products/index', {
                title: 'Quan ly san pham',
                products: productModel.getAll(),
                error
            });
        }

        productModel.add(req.body);
        res.redirect('/products');
    } catch (err) {
        next(err);
    }
};

// Hien thi form sua san pham
exports.editForm = (req, res, next) => {
    const product = productModel.findById(req.params.id);

    if (!product) {
        const err = new Error('San pham khong ton tai!');
        err.status = 404;
        return next(err);
    }

    res.render('products/edit', {
        title: 'Chinh sua san pham',
        product,
        error: null
    });
};

// Cap nhat san pham
exports.update = (req, res, next) => {
    const product = productModel.findById(req.params.id);

    if (!product) {
        const err = new Error('San pham khong ton tai!');
        err.status = 404;
        return next(err);
    }

    const error = validate(req.body);

    if (error) {
        return res.status(400).render('products/edit', {
            title: 'Chinh sua san pham',
            product: {
                ...product,
                ...req.body
            },
            error
        });
    }

    productModel.update(req.params.id, req.body);
    res.redirect('/products');
};

// Xoa san pham
exports.delete = (req, res, next) => {
    const result = productModel.delete(req.params.id);

    if (!result) {
        const err = new Error('San pham khong ton tai!');
        err.status = 404;
        return next(err);
    }

    res.redirect('/products');
};