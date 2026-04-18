const path = require('path');
// Load .env: try local first (Render), then parent dir (local dev)
require('dotenv').config({ path: path.resolve(__dirname, '.env') });
require('dotenv').config({ path: path.resolve(__dirname, '..', '.env') });
const express = require('express');
const cors = require('cors');

const osintRoutes = require('./routes/osint');
const imintRoutes = require('./routes/imint');
const uploadRoutes = require('./routes/upload');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors({
    origin: process.env.FRONTEND_URL || '*',
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type']
}));
app.use(express.json());

// Serve uploaded files statically
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/api/osint', osintRoutes);
app.use('/api/imint', imintRoutes);
app.use('/api/upload', uploadRoutes);

// Health check
app.get('/api/health', (req, res) => {
    res.json({
        status: 'operational',
        timestamp: new Date().toISOString(),
        services: {
            mongodb: process.env.MONGO_URI ? 'configured' : 'not configured',
            s3: process.env.AWS_ACCESS_KEY_ID ? 'configured' : 'not configured'
        }
    });
});

// Start
app.listen(PORT, () => {
    console.log(`🛰️  Intelligence Fusion API running on port ${PORT}`);
    console.log(`   MongoDB: ${process.env.MONGO_URI ? '✅ Configured' : '⚠️  Not configured (set MONGO_URI)'}`);
    console.log(`   AWS S3:  ${process.env.AWS_ACCESS_KEY_ID ? '✅ Configured' : '⚠️  Not configured (set AWS keys)'}`);
});
