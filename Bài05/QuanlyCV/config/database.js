const mongoose = require('mongoose');

const connectDB = async() => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB ket noi thanh cong!');
    } catch (error) {
        console.error('Loi ket noi MongoDB:', error.message);
        process.exit(1);
    }
};

module.exports = connectDB;