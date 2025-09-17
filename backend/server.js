const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Database
const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/decorverse';
mongoose
  .connect(mongoUri, { dbName: process.env.MONGO_DB_NAME || undefined })
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.error('MongoDB connection error:', err.message));

// Routes
app.get('/', (req, res) => {
  res.send('API Running');
});
app.use('/api/auth', require('./src/routes/auth'));

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});