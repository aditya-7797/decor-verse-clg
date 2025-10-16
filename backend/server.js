const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const requirementsRoutes = require("./src/routes/requirements");
const reviewRoutes = require("./src/routes/reviewRoutes");
const contactRoutes = require("./src/routes/contactRoutes");


dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Database
const mongoUri = process.env.MONGO_URI;
mongoose
  .connect(mongoUri, { dbName: process.env.MONGO_DB_NAME || undefined })
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.error('MongoDB connection error:', err.message));

// Routes
app.get('/', (req, res) => {
  res.send('API Running');
});
app.use('/api/auth', require('./src/routes/auth'));
app.use("/api/requirements", requirementsRoutes);
app.use('/api/designs', require('./src/routes/designs'));
app.use('/api/estimate', require('./src/routes/estimate'));
app.use("/api/reviews", reviewRoutes);
app.use("/api/contact", contactRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
