/**
 * Express API Gateway — Main Server
 * Connects React frontend to FastAPI ML service
 */
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const { initDB } = require('./db');
const deliveryRoutes = require('./routes/delivery');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Request logging
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} | ${req.method} ${req.path}`);
    next();
});

// Routes
app.use('/', deliveryRoutes);

// Root health check
app.get('/', (req, res) => {
    res.json({
        service: 'Delivery Intelligence API Gateway',
        version: '1.0.0',
        endpoints: [
            'POST /evaluate-delivery',
            'GET  /orders',
            'GET  /agents/status'
        ]
    });
});

// Start server
async function start() {
    await initDB();
    app.listen(PORT, () => {
        console.log(`\n🚀 API Gateway running on http://localhost:${PORT}`);
        console.log(`   ML Service expected at ${process.env.ML_SERVICE_URL || 'http://localhost:8000'}`);
        console.log(`   Endpoints:`);
        console.log(`     POST /evaluate-delivery`);
        console.log(`     GET  /orders`);
        console.log(`     GET  /agents/status\n`);
    });
}

start().catch(console.error);
