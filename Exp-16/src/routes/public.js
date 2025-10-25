const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.send('This is a public route. No authentication required.');
});

module.exports = router;
