
const express = require('express');

const app = express();

app.use(express.json());

// Home route
app.get('/', (req, res) => {
    res.send('Welcome to Jenkins CI/CD Task 2!');
});

// Health check route
app.get('/health', (req, res) => {
    res.json({
        status: 'OK',
        message: 'Application is running successfully'
    });
});

module.exports = app;

