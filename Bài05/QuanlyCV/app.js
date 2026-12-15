require('dotenv').config();

const express = require('express');
const cors = require('cors');
const connectDB = require('./config/database');

const taskRoutes = require('./routes/taskRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'API QUAN LY CONG VIEC DANG HOAT DONG',
        endpoints: {
            tasks: '/api/tasks'
        }
    });
});

app.use('/api/tasks', taskRoutes);

// Xu ly duong dan khong ton tai
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Khong tim thay API'
    });
});

const PORT = process.env.PORT || 5000;

const startServer = async() => {
    await connectDB();

    app.listen(PORT, '0.0.0.0', () => {
        console.log(`Server dang chay tai http://localhost:${PORT}`);
    });
};

startServer();