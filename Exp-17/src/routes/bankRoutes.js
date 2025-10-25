// routes/bankRoutes.js
const express = require('express');
const verifyToken = require('../middleware/auth');

const router = express.Router();

let balance = 1000; // initial balance

// GET /balance → check balance
router.get('/balance', verifyToken, (req, res) => {
  res.json({ balance });
});

// POST /deposit → add money
router.post('/deposit', verifyToken, (req, res) => {
  const { amount } = req.body;

  if (!amount || amount <= 0) {
    return res.status(400).json({ message: 'Invalid deposit amount' });
  }

  balance += amount;
  res.json({ message: `Deposited $${amount}`, newBalance: balance });
});

// POST /withdraw → withdraw money
router.post('/withdraw', verifyToken, (req, res) => {
  const { amount } = req.body;

  if (!amount || amount <= 0) {
    return res.status(400).json({ message: 'Invalid withdrawal amount' });
  }

  if (amount > balance) {
    return res.status(400).json({ message: 'Insufficient balance' });
  }

  balance -= amount;
  res.json({ message: `Withdrew $${amount}`, newBalance: balance });
});

module.exports = router;
