const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.send('You have accessed a protected route with a valid Bearer token!');
});

module.exports = router;
