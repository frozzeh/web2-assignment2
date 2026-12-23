const express = require('express');
const profileRoutes = require('./routes/profileRoutes');

const app = express();

app.use((req, res, next) => {
    console.log(req.method, req.originalUrl);
    next();
});
app.use(express.json());
app.use('/api/profiles', profileRoutes);

app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' });
});

app.use((err, req, res, next) => {
    if (res.headersSent) return next(err);
    if (err.type === 'entity.parse.failed') {
        return res.status(400).json({ error: 'Invalid JSON' });
    }
    console.error(err.message);
    res.status(500).json({ error: 'Internal server error' });
});

module.exports = app;
