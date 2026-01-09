const express = require('express');
const dotenv = require('dotenv');
const bodyParser = require('body-parser');
const cors = require('cors');

dotenv.config();

const connectDB = require('./config/db');
const authRoutes = require('./routes/auth');
const authenticateToken = require('./middleware/authMiddleware');

const app = express();
app.use(bodyParser.json());
app.use(cors());

connectDB();

app.get('/', (req, res) => {
    res.send('Server is running');
});

// ✅ Auth routes
app.use('/api/auth', authRoutes);

// ✅ Protected route
app.get('/api/dashboard', authenticateToken, (req, res) => {
    res.json({
        message: `Welcome ${req.user.username}`,
        email: req.user.email
    });
});

// ✅ Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: 'Something went wrong!' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
