// server/index.js
// 1️⃣ Load environment variables FIRST
require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// Optional sanity‑check – delete after you confirm it works
console.log('MONGO_URI from env:', process.env.MONGO_URI);

// Middleware
app.use(cors());
app.use(express.json());

// 2️⃣ Connect to MongoDB – no extra flags needed in Mongoose 6+
mongoose
  .connect(process.env.MONGO_URI)          // <-- only the URI is required
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.error('❌ MongoDB connection error:', err));

// 3️⃣ API routes
const pagesRoutes = require('./routes/pages');
app.use('/api/pages', pagesRoutes);

// 4️⃣ Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
