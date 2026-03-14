/**
 * Senior Developer Core Server
 * Project: New Proj 2026
 */
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// 1. Middlewares (الإعدادات الوسيطة)
app.use(cors());
app.use(express.json()); // لدعم قراءة الـ JSON في الطلبات

// 2. Health Check Route (للتأكد من عمل السيرفر)
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'UP',
        agent: 'Senior Developer Agent',
        timestamp: new Date().toISOString()
    });
});

// 3. Error Handling (صيد الأخطاء - معيار احترافي)
app.use((err, req, res, next) => {
    console.error(`[Error] ${err.stack}`);
    res.status(500).json({
        error: 'Internal Server Error',
        message: err.message
    });
});

// 4. Start Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`--------------------------------------------------`);
    console.log(`🚀 Agency Agent is LIVE on port: ${PORT}`);
    console.log(`📂 Project Path: D:\\Apps\\2026\\New Proj`);
    console.log(`--------------------------------------------------`);
});