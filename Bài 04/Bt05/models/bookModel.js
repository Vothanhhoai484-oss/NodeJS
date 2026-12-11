let books = [
    { id: 1, code: 'S001', name: 'Dế Mèn Phiêu Lưu Ký', author: 'Tô Hoài', category: 'Văn học', year: 1941, quantity: 15 },
    { id: 2, code: 'S002', name: 'Tuổi Thơ Dữ Dội', author: 'Phùng Quán', category: 'Văn học', year: 1988, quantity: 12 },
    { id: 3, code: 'S003', name: 'Lập Trình JavaScript', author: 'Nguyễn Văn Ba', category: 'Công nghệ', year: 2022, quantity: 20 },
    { id: 4, code: 'S004', name: 'Đắc Nhân Tâm', author: 'Dale Carnegie', category: 'Kỹ năng sống', year: 1936, quantity: 18 },
    { id: 5, code: 'S005', name: 'Nhà Giả Kim', author: 'Paulo Coelho', category: 'Tiểu thuyết', year: 1988, quantity: 10 },
    { id: 6, code: 'S006', name: 'Clean Code', author: 'Robert C. Martin', category: 'Công nghệ', year: 2008, quantity: 8 },
    { id: 7, code: 'S007', name: 'Tôi Thấy Hoa Vàng Trên Cỏ Xanh', author: 'Nguyễn Nhật Ánh', category: 'Văn học', year: 2010, quantity: 14 },
    { id: 8, code: 'S008', name: 'Những Tấm Lòng Cao Cả', author: 'Edmondo De Amicis', category: 'Văn học', year: 1886, quantity: 9 },
    { id: 9, code: 'S009', name: 'Cơ Sở Dữ Liệu', author: 'Nguyễn Kim Tuấn', category: 'Công nghệ', year: 2021, quantity: 16 },
    { id: 10, code: 'S010', name: 'Đi Tìm Lẽ Sống', author: 'Viktor Frankl', category: 'Kỹ năng sống', year: 1946, quantity: 11 }
];

function getAll() {
    return [...books];
}

function findById(id) {
    return books.find(book => book.id === Number(id));
}

function findByCode(code) {
    return books.find(
        book => book.code.toLowerCase() === code.toLowerCase()
    );
}

function search(keyword) {
    const key = String(keyword || '').trim().toLowerCase();

    if (!key) return getAll();

    return books.filter(book =>
        book.code.toLowerCase().includes(key) ||
        book.name.toLowerCase().includes(key) ||
        book.author.toLowerCase().includes(key) ||
        book.category.toLowerCase().includes(key)
    );
}

function add(data) {
    const id = books.length ?
        Math.max(...books.map(book => book.id)) + 1 :
        1;

    const newBook = { id, ...data };
    books.push(newBook);

    return newBook;
}

function update(id, data) {
    const index = books.findIndex(
        book => book.id === Number(id)
    );

    if (index === -1) return null;

    books[index] = {
        ...books[index],
        ...data,
        id: Number(id)
    };

    return books[index];
}

function remove(id) {
    const index = books.findIndex(
        book => book.id === Number(id)
    );

    if (index === -1) return false;

    books.splice(index, 1);
    return true;
}

module.exports = {
    getAll,
    findById,
    findByCode,
    search,
    add,
    update,
    remove
};