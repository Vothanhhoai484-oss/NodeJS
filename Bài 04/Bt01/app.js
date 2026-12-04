const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Su dung CSS trong thu muc public
app.use(express.static(path.join(__dirname, 'public')));

// Tao giao dien chung
function renderPage(title, content, activeRoute) {
    const menu = [
        { url: '/', name: 'Trang ch&#7911;' },
        { url: '/about', name: 'Gi&#7899;i thi&#7879;u' },
        { url: '/skills', name: 'K&#7929; n&#259;ng' },
        { url: '/hobbies', name: 'S&#7903; th&#237;ch' },
        { url: '/contact', name: 'Li&#234;n h&#7879;' }
    ];

    const menuHTML = menu.map(item => `
        <a href="${item.url}"
           class="${activeRoute === item.url ? 'active' : ''}">
            ${item.name}
        </a>
    `).join('');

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

        <header class="header">
            <h1>MY PERSONAL WEBSITE</h1>
            <p>Website gi&#7899;i thi&#7879;u b&#7843;n th&#226;n s&#7917; d&#7909;ng Express Framework</p>
        </header>

        <nav class="navbar">
            ${menuHTML}
        </nav>

        <main class="container">
            ${content}
        </main>

        <footer class="footer">
            <p>&copy; 2026 - EXPRESS FRAMEWORK</p>
            <p>Website gi&#7899;i thi&#7879;u b&#7843;n th&#226;n</p>
        </footer>

    </body>
    </html>
    `;
}

// ROUTE 1: Trang chu
app.get('/', (req, res) => {
    const content = `
        <section class="hero">
            <div class="avatar">VH</div>
            <h2>Xin ch&#224;o! T&#244;i l&#224; V&#245; Thanh Ho&#224;i</h2>
            <p>Ch&#224;o m&#7915;ng b&#7841;n &#273;&#7871;n v&#7899;i website c&#7911;a t&#244;i.</p>
            <a href="/about" class="button">T&#236;m hi&#7875;u v&#7873; t&#244;i</a>
        </section>

        <section class="card">
            <h2>Ch&#224;o m&#7915;ng &#273;&#7871;n v&#7899;i website</h2>
            <p>
                &#272;&#226;y l&#224; website &#273;&#432;&#7907;c x&#226;y d&#7921;ng
                b&#7857;ng Node.js v&#224; Express Framework.
                Website gi&#7899;i thi&#7879;u th&#244;ng tin c&#225; nh&#226;n,
                k&#7929; n&#259;ng, s&#7903; th&#237;ch v&#224; li&#234;n h&#7879;.
            </p>
        </section>
    `;

    res.send(renderPage('Trang chu', content, '/'));
});

// ROUTE 2: Gioi thieu
app.get('/about', (req, res) => {
    const content = `
        <section class="card">
            <h2>Gi&#7899;i thi&#7879;u b&#7843;n th&#226;n</h2>

            <div class="info">
                <p><strong>H&#7885; v&#224; t&#234;n:</strong> V&#245; Thanh Ho&#224;i</p>
                <p><strong>Ngh&#7873; nghi&#7879;p:</strong> Sinh vi&#234;n</p>
                <p><strong>Tr&#432;&#7901;ng:</strong> Cao &#273;&#7859;ng K&#7929; thu&#7853;t C&#244;ng ngh&#7879; Nha Trang</p>
                <p><strong>L&#7899;p:</strong> C&#272;-CNTT18A</p>
                <p><strong>Ng&#224;nh:</strong> C&#244;ng ngh&#7879; th&#244;ng tin</p>
                <p><strong>&#272;&#7883;a &#273;i&#7875;m:</strong> Nha Trang, Kh&#225;nh H&#242;a</p>
            </div>

            <h3>M&#7909;c ti&#234;u</h3>
            <p>
                Kh&#244;ng ng&#7915;ng h&#7885;c h&#7887;i, n&#226;ng cao
                ki&#7871;n th&#7913;c l&#7853;p tr&#236;nh v&#224;
                ph&#225;t tri&#7875;n b&#7843;n th&#226;n.
            </p>
        </section>
    `;

    res.send(renderPage('Gioi thieu', content, '/about'));
});

// ROUTE 3: Ky nang
app.get('/skills', (req, res) => {
    const content = `
        <section class="card">
            <h2>K&#7929; n&#259;ng c&#7911;a t&#244;i</h2>

            <div class="skill">
                <p>HTML v&#224; CSS</p>
                <div class="progress"><div style="width:75%"></div></div>
            </div>

            <div class="skill">
                <p>JavaScript</p>
                <div class="progress"><div style="width:65%"></div></div>
            </div>

            <div class="skill">
                <p>Node.js v&#224; Express</p>
                <div class="progress"><div style="width:60%"></div></div>
            </div>

            <div class="skill">
                <p>React Native</p>
                <div class="progress"><div style="width:55%"></div></div>
            </div>

            <p class="note">
                C&#225;c m&#7913;c &#273;&#7897; tr&#234;n l&#224; t&#7921; &#273;&#225;nh gi&#225;.
            </p>
        </section>
    `;

    res.send(renderPage('Ky nang', content, '/skills'));
});

// ROUTE 4: So thich
app.get('/hobbies', (req, res) => {
    const content = `
        <section class="card">
            <h2>S&#7903; th&#237;ch c&#225; nh&#226;n</h2>

            <div class="hobby-list">
                <div class="hobby-item">
                    <span>&#128187;</span>
                    <h3>L&#7853;p tr&#236;nh</h3>
                    <p>T&#236;m hi&#7875;u c&#244;ng ngh&#7879; m&#7899;i.</p>
                </div>

                <div class="hobby-item">
                    <span>&#127925;</span>
                    <h3>Nghe nh&#7841;c</h3>
                    <p>Th&#432; gi&#227;n sau gi&#7901; h&#7885;c.</p>
                </div>

                <div class="hobby-item">
                    <span>&#128218;</span>
                    <h3>&#272;&#7885;c s&#225;ch</h3>
                    <p>H&#7885;c h&#7887;i ki&#7871;n th&#7913;c.</p>
                </div>

                <div class="hobby-item">
                    <span>&#9917;</span>
                    <h3>Th&#7875; thao</h3>
                    <p>R&#232;n luy&#7879;n s&#7913;c kh&#7887;e.</p>
                </div>
            </div>
        </section>
    `;

    res.send(renderPage('So thich', content, '/hobbies'));
});

// ROUTE 5: Lien he
app.get('/contact', (req, res) => {
    const content = `
        <section class="card">
            <h2>Th&#244;ng tin li&#234;n h&#7879;</h2>

            <div class="info">
                <p><strong>H&#7885; v&#224; t&#234;n:</strong> V&#245; Thanh Ho&#224;i</p>
                <p><strong>Email:</strong> B&#7841;n b&#7893; sung email c&#7911;a m&#236;nh</p>
                <p><strong>&#272;&#7883;a ch&#7881;:</strong> Nha Trang, Kh&#225;nh H&#242;a</p>
            </div>

            <h3>Li&#234;n h&#7879; v&#7899;i t&#244;i</h3>
            <p>
                C&#7843;m &#417;n b&#7841;n &#273;&#227; gh&#233; th&#259;m website.
                R&#7845;t vui &#273;&#432;&#7907;c k&#7871;t n&#7889;i.
            </p>
        </section>
    `;

    res.send(renderPage('Lien he', content, '/contact'));
});

// XU LY DUONG DAN KHONG TON TAI - HTTP 404
app.use((req, res) => {
    const content = `
        <section class="card error-page">
            <h2>404 - Kh&#244;ng t&#236;m th&#7845;y trang</h2>
            <p>&#272;&#432;&#7901;ng d&#7851;n b&#7841;n truy c&#7853;p kh&#244;ng t&#7891;n t&#7841;i.</p>
            <a href="/" class="button">Quay v&#7873; trang ch&#7911;</a>
        </section>
    `;

    res.status(404).send(renderPage('Loi 404', content, ''));
});

// Khoi dong server
app.listen(PORT, () => {
    console.log(`Server dang chay tai http://localhost:${PORT}`);
});