const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Su dung CSS trong thu muc public
app.use(express.static(path.join(__dirname, 'public')));

// Mang du lieu 10 san pham
const products = [
    { id: 1, name: 'iPhone 16', price: 22000000, category: 'Dien thoai' },
    { id: 2, name: 'Samsung Galaxy S24', price: 18000000, category: 'Dien thoai' },
    { id: 3, name: 'MacBook Air M3', price: 27000000, category: 'Laptop' },
    { id: 4, name: 'Dell Inspiron 15', price: 16000000, category: 'Laptop' },
    { id: 5, name: 'iPad Air', price: 15000000, category: 'May tinh bang' },
    { id: 6, name: 'AirPods Pro 2', price: 5500000, category: 'Phu kien' },
    { id: 7, name: 'Apple Watch SE', price: 6500000, category: 'Dong ho' },
    { id: 8, name: 'Chuột Logitech M331', price: 450000, category: 'Phu kien' },
    { id: 9, name: 'Ban phim co', price: 1200000, category: 'Phu kien' },
    { id: 10, name: 'Man hinh Samsung 24 inch', price: 3200000, category: 'Man hinh' }
];

// Dinh dang tien te
function formatPrice(price) {
    return Number(price).toLocaleString('vi-VN') + ' VND';
}

// Tao giao dien HTML chung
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
            <h1>QUAN LY SAN PHAM</h1>
            <p>Bai 02 - Express Framework</p>
        </header>

        <nav>
            <a href="/">Trang chu</a>
            <a href="/products">Danh sach san pham</a>
            <a href="/search">Tim kiem</a>
            <a href="/filter">Loc theo gia</a>
        </nav>

        <main class="container">
            ${content}
        </main>

        <footer>
            <p>&copy; 2026 - EXPRESS FRAMEWORK</p>
        </footer>
    </body>
    </html>
    `;
}

// Tao bang hien thi san pham
function renderProductList(list) {
    if (list.length === 0) {
        return '<p class="empty">Khong tim thay san pham phu hop!</p>';
    }

    return `
        <div class="table-wrapper">
            <table>
                <thead>
                    <tr>
                        <th>Ma SP</th>
                        <th>Ten san pham</th>
                        <th>Gia</th>
                        <th>Danh muc</th>
                        <th>Chi tiet</th>
                    </tr>
                </thead>
                <tbody>
                    ${list.map(product => `
                        <tr>
                            <td>${product.id}</td>
                            <td>${product.name}</td>
                            <td>${formatPrice(product.price)}</td>
                            <td>${product.category}</td>
                            <td>
                                <a class="button"
                                   href="/products/${product.id}">
                                   Xem chi tiet
                                </a>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `;
}

// Trang chu
app.get('/', (req, res) => {
    const content = `
        <section class="card">
            <h2>Chao mung den voi ung dung quan ly san pham</h2>
            <p>Ung dung duoc xay dung bang Node.js va Express Framework.</p>
            <p>Chuc nang: xem danh sach, xem chi tiet, tim kiem va loc san pham.</p>
            <a class="button" href="/products">Xem danh sach san pham</a>
        </section>
    `;

    res.send(renderPage('Trang chu', content));
});

// Route 1: Hien thi danh sach san pham
app.get('/products', (req, res) => {
    const content = `
        <section class="card">
            <h2>Danh sach san pham</h2>
            <p>Hien co ${products.length} san pham trong he thong.</p>
            ${renderProductList(products)}
        </section>
    `;

    res.send(renderPage('Danh sach san pham', content));
});

// Route 2: Xem chi tiet san pham theo ID
app.get('/products/:id', (req, res) => {
    const id = Number(req.params.id);
    const product = products.find(item => item.id === id);

    if (!product) {
        return res.status(404).send(renderPage('Khong tim thay', `
            <section class="card">
                <h2>Khong tim thay san pham</h2>
                <p>San pham co ma ${req.params.id} khong ton tai!</p>
                <a class="button" href="/products">Quay lai danh sach</a>
            </section>
        `));
    }

    const content = `
        <section class="card detail">
            <h2>Chi tiet san pham</h2>
            <p><strong>Ma san pham:</strong> ${product.id}</p>
            <p><strong>Ten san pham:</strong> ${product.name}</p>
            <p><strong>Gia:</strong> ${formatPrice(product.price)}</p>
            <p><strong>Danh muc:</strong> ${product.category}</p>
            <a class="button" href="/products">Quay lai danh sach</a>
        </section>
    `;

    res.send(renderPage('Chi tiet san pham', content));
});

// Route 3: Tim kiem san pham theo ten
app.get('/search', (req, res) => {
    const name = (req.query.name || '').trim();

    let result = [];

    if (name) {
        result = products.filter(product =>
            product.name.toLowerCase().includes(name.toLowerCase())
        );
    }

    const content = `
        <section class="card">
            <h2>Tim kiem san pham theo ten</h2>

            <form action="/search" method="GET">
                <input
                    type="text"
                    name="name"
                    placeholder="Nhap ten san pham..."
                    value="${escapeHTML(name)}"
                >
                <button type="submit">Tim kiem</button>
            </form>

            ${name
                ? `<h3>Ket qua tim kiem: "${escapeHTML(name)}"</h3>
                   <p>Tim thay ${result.length} san pham.</p>
                   ${renderProductList(result)}`
                : '<p>Vui long nhap ten san pham de tim kiem.</p>'
            }
        </section>
    `;

    res.send(renderPage('Tim kiem san pham', content));
});

// Route 4: Loc san pham theo gia toi da
app.get('/filter', (req, res) => {
    const maxPriceText = req.query.maxPrice || '';
    const maxPrice = Number(maxPriceText);

    let result = [];
    let error = '';

    if (maxPriceText !== '') {
        if (!Number.isFinite(maxPrice) || maxPrice < 0) {
            error = 'Vui long nhap muc gia hop le (lon hon hoac bang 0)!';
        } else {
            result = products.filter(product => product.price <= maxPrice);
        }
    }

    const content = `
        <section class="card">
            <h2>Loc san pham theo gia</h2>

            <form action="/filter" method="GET">
                <input
                    type="number"
                    name="maxPrice"
                    min="0"
                    placeholder="Nhap gia toi da..."
                    value="${escapeHTML(maxPriceText)}"
                >
                <button type="submit">Loc san pham</button>
            </form>

            ${error
                ? `<p class="error">${error}</p>`
                : maxPriceText !== ''
                    ? `<h3>San pham co gia toi da ${formatPrice(maxPrice)}</h3>
                       <p>Tim thay ${result.length} san pham.</p>
                       ${renderProductList(result)}`
                    : '<p>Nhap gia toi da de loc san pham.</p>'
            }
        </section>
    `;

    res.send(renderPage('Loc san pham theo gia', content));
});

// Ham xu ly ky tu HTML khi hien thi du lieu nhap vao
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    })[char]);
}

// Xu ly duong dan khong ton tai
app.use((req, res) => {
    res.status(404).send(renderPage('Loi 404', `
        <section class="card">
            <h2>404 - Khong tim thay trang</h2>
            <p>Duong dan ban truy cap khong ton tai.</p>
            <a class="button" href="/">Quay ve trang chu</a>
        </section>
    `));
});

// Khoi dong server
app.listen(PORT, () => {
    console.log(`Server dang chay tai http://localhost:${PORT}`);
});