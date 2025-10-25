// server.js
const express = require('express');
const bodyParser = require('body-parser');
const authRoutes = require('./routes/authRoutes');
const bankRoutes = require('./routes/bankRoutes');

const app = express();
const PORT = 3000;

app.use(bodyParser.json());

// Base routes
app.use('/', authRoutes);
app.use('/', bankRoutes);

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
