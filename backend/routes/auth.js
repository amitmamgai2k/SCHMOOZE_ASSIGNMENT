const express = require('express');
const router = express.Router();
const User = require('../models/User');
// const bcrypt = require('bcryptjs'); // Assuming we add auth later properly
// const jwt = require('jsonwebtoken');

// Register
router.post('/register', async (req, res) => {
    try {
        const { username, email, password } = req.body;
        // In a real app, hash password here
        const newUser = new User({ username, email, password }); // Warning: Plain text password for now
        const savedUser = await newUser.save();
        res.status(201).json(savedUser);
    } catch (err) {
        res.status(500).json(err);
    }
});

// Login
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) return res.status(404).json("User not found");

        // In a real app, compare hashed password
        if (user.password !== password) return res.status(400).json("Wrong credentials");

        const { password: p, ...others } = user._doc;
        res.status(200).json(others);
    } catch (err) {
        res.status(500).json(err);
    }
});

module.exports = router;
