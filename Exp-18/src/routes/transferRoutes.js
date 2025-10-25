// routes/transferRoutes.js
const express = require('express');
const User = require('../models/User');
const router = express.Router();

// Create sample users
router.post('/create-users', async (req, res) => {
  try {
    await User.deleteMany(); // clear old users for fresh testing

    const users = await User.insertMany([
      { name: 'Alice', balance: 1000 },
      { name: 'Bob', balance: 500 }
    ]);

    res.status(201).json({
      message: 'Users created',
      users
    });
  } catch (error) {
    res.status(500).json({ message: 'Error creating users', error });
  }
});

// Transfer money from one user to another
router.post('/transfer', async (req, res) => {
  const { fromUserId, toUserId, amount } = req.body;

  try {
    const sender = await User.findById(fromUserId);
    const receiver = await User.findById(toUserId);

    if (!sender || !receiver) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (sender.balance < amount) {
      return res.status(400).json({ message: 'Insufficient balance' });
    }

    // Step 1: deduct from sender
    sender.balance -= amount;
    await sender.save();

    // Step 2: add to receiver
    receiver.balance += amount;
    await receiver.save();

    res.status(200).json({
      message: `Transferred $${amount} from ${sender.name} to ${receiver.name}`,
      senderBalance: sender.balance,
      receiverBalance: receiver.balance
    });
  } catch (error) {
    res.status(500).json({ message: 'Transfer failed', error });
  }
});

module.exports = router;
