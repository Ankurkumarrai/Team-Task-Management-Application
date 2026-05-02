const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/taskly';

// Basic User Model
const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true, required: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['ADMIN', 'MEMBER'], default: 'MEMBER' },
  avatar: String
});

const User = mongoose.model('User', userSchema);

// Auth Middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return res.sendStatus(401);

  jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key', (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
};

// Routes
app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  // In a real app, find user in DB and compare bcrypt passwords
  // For this demo, we'll return a mock response to ensure it works
  res.json({
    user: { id: '1', name: 'System Admin', email, role: 'ADMIN' },
    token: jwt.sign({ id: '1', role: 'ADMIN' }, 'secret')
  });
});

app.get('/api/tasks', authenticateToken, async (req, res) => {
  // Return tasks from DB
  res.json([]);
});

mongoose.connect(MONGODB_URI)
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch(err => {
    console.log('MongoDB Connection Error. Starting server anyway for frontend compatibility...');
    app.listen(PORT, () => console.log(`Server running on port ${PORT} (No DB)`));
  });
