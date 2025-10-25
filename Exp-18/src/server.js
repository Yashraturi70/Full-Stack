// server.js
const express = require('express');
const bodyParser = require('body-parser');
const connectDB = require('./config/db');
const transferRoutes = require('./routes/transferRoutes');

const app = express();
const PORT = 3000;

// Connect to MongoDB
connectDB();

// Middleware
app.use(bodyParser.json());

// Routes
app.use('/', transferRoutes);

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
