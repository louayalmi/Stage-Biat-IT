require('dotenv').config({ path: '.env' });
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const connectDB = require('./config/db');
const authRoutes = require('./routes/auth');
const agentRoutes = require('./routes/agent');

const app = express();

app.use(helmet());
app.use(cors({ origin: 'http://localhost:4200' }));
app.use(express.json());

connectDB();

app.use('/api/auth', authRoutes);
app.use('/api/agents', agentRoutes);

// Global error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));