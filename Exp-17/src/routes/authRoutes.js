// routes/authRoutes.js
const express = require('express');
const jwt = require('jsonwebtoken');
const { SECRET_KEY } = require('../config/secret');

const router = express.Router();

// Hardcoded credentials
const user = {
  username: 'user1',
  password: 'password123'
};

// POST /login → generate JWT token
router.post('/login', (req, res) => {
  const { username, password } = req.body;

  if (username === user.username && password === user.password) {
    const token = jwt.sign({ username }, SECRET_KEY, { expiresIn: '1h' });
    res.json({ token });
  } else {
    res.status(401).json({ message: 'Invalid credentials' });
  }
});

module.exports = router;
