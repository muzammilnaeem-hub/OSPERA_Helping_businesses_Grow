require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');
const cors = require('cors');

const app = express();

// ✅ Connect to MongoDB Atlas
connectDB();

// ✅ Enable CORS (important for Flutter Web on Chrome)
app.use(cors({
  origin: [
    'http://localhost:5555', // Flutter Web default
    'http://localhost:5000', // Backend itself
    'http://127.0.0.1:5555', // Sometimes Flutter uses 127.0.0.1
  ],
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

// ✅ Parse incoming JSON
app.use(express.json());

// ✅ API routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/admin', require('./routes/admin'));

// ✅ Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
