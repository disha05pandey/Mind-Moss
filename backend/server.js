const express = require('express');
const cors = require('cors');
const path = require('path');
const jwt = require('jsonwebtoken'); // Add this line
require('dotenv').config();
const { db, dbHelpers, checkTables } = require('./database/database');
const { authRouter } = require('./routes/auth'); // ← ADD THIS LINE

const app = express();
const PORT = process.env.PORT || 3000;
const cookieParser = require('cookie-parser');

// Error handling middleware
const errorHandler = (err, req, res, next) => {
    console.error('Error:', err.stack);
    res.status(500).json({ error: 'Internal Server Error' });
};

// Middleware
app.use(cors({
    origin: true, // Allow requests from your frontend
    credentials: true // Allow cookies to be sent
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Serve static files
app.use('/static', express.static(path.join(__dirname, '../frontend/public')));

// API routes
app.get('/api', (req, res, next) => {
    try {
        res.json({ message: 'StudyVibe API is running' });
    } catch (error) {
        next(error);
    }
});

app.get('/api/test', (req, res, next) => {
    try {
        res.json({ 
            message: 'StudyVibe API connection successful!',
            status: 'online',
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        next(error);
    }
});

// Authentication routes - ADD THIS LINE
app.use('/api/auth', authRouter); // ← ADD THIS LINE

// Database test route
app.get('/api/db-test', async (req, res) => {
    try {
        // First test if we can query the database at all
        await dbHelpers.all('SELECT 1');
        
        // If we get here, connection is successful
        const tables = await dbHelpers.all(`
            SELECT name FROM sqlite_master 
            WHERE type='table' AND name NOT LIKE 'sqlite_%'
        `);

        res.json({
            success: true,
            status: 'success',
            message: 'Database connection successful',
            tables: tables.map(t => t.name),
            tables_count: tables.length,
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        console.error('Database connection error:', error);
        res.status(500).json({
            success: false,
            status: 'error',
            message: 'Database connection failed',
            error: error.message,
            timestamp: new Date().toISOString()
        });
    }
});

// Serve index.html for client-side routing
app.get('/', (req, res, next) => {
    try {
        res.sendFile(path.join(__dirname, '../frontend/public/index.html'));
    } catch (error) {
        next(error);
    }
});

// Add this route with your other static routes
app.get('/timer', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/public/timer.html'));
});

app.get('/static/timer.html', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/public/timer.html'));
});

// Error handling middleware should be last
app.use(errorHandler);

// Start server with error handling
const server = app.listen(PORT, () => {
    console.log('=================================');
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`📊 Database: ${process.env.NODE_ENV}`);
    console.log(`🌐 API URL: http://localhost:${PORT}`);
    console.log('=================================');
}).on('error', (error) => {
    console.error('❌ Server failed to start:', error);
    process.exit(1);
});

// Handle process termination
process.on('SIGTERM', () => {
    db.close((err) => {
        if (err) {
            console.error('Error closing database:', err);
        } else {
            console.log('Database connection closed');
        }
        server.close(() => {
            console.log('Server terminated');
            process.exit(0);
        });
    });
});
