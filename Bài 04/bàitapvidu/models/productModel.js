let products = [{
        id: 1,
        name: 'Ban phim co',
        price: 650000,
        description: 'Ban phim co'
    },
    {
        id: 2,
        name: 'Chuot khong day',
        price: 250000,
        description: 'Chuot khong day tien dung'
    },
    {
        id: 3,
        name: 'Tai nghe Bluetooth',
        price: 490000,
        description: 'Tai nghe Bluetooth'
    }
];

let nextId = 4;

const productModel = {
    // Lấy danh sách sản phẩm
    getAll() {
        return products;
    },

    // Tìm sản phẩm theo ID
    findById(id) {
        return products.find(p => p.id === Number(id));
    },

    // Thêm sản phẩm
    add(data) {
        products.push({
            id: nextId++,
            name: data.name.trim(),
            price: Number(data.price),
            description: (data.description || '').trim()
        });
    },

    // Cập nhật sản phẩm
    update(id, data) {
        const product = this.findById(id);

        if (!product) {
            return false;
        }

        product.name = data.name.trim();
        product.price = Number(data.price);
        product.description = (data.description || '').trim();

        return true;
    },

    // Xóa sản phẩm
    delete(id) {
        const index = products.findIndex(
            p => p.id === Number(id)
        );

        if (index === -1) {
            return false;
        }

        products.splice(index, 1);
        return true;
    }
};

module.exports = productModel;