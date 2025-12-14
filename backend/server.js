require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// Middleware
app.use(express.json());
app.use(cors({
    origin: '*', // Allow all origins for dev simplicity
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

// Database Connection
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/schmooze')
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.error(err));

// Routes
// app.use('/api/auth', require('./routes/auth')); // Optional for this MVP
app.use('/api/ideas', require('./routes/ideas'));

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
