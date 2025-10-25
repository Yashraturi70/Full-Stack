const express = require('express');
const logger = require('./middleware/logger');
const authenticateToken = require('./middleware/auth');
const publicRoutes = require('./routes/public');
const protectedRoutes = require('./routes/protected');

const app = express();
const PORT = 3000;

app.use(logger);
app.use('/public', publicRoutes);
app.use('/protected', authenticateToken, protectedRoutes);

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
