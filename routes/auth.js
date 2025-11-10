const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Signup Route
router.post('/signup', async (req, res) => {
  try {
    const { role, email, password, ...rest } = req.body;
    if(!role || !email || !password) return res.status(400).json({ msg: 'Missing required fields' });

    const existing = await User.findOne({ email });
    if(existing) return res.status(400).json({ msg: 'User already exists' });

    const salt = await bcrypt.genSalt(10);
    const hashed = await bcrypt.hash(password, salt);

    const user = new User({ role, email, password: hashed, ...rest, status: role === 'admin' ? 'approved' : 'pending' });
    await user.save();

    res.json({ msg: 'Signup submitted', userId: user._id });
  } catch(err){
    console.error(err);
    res.status(500).send('Server error');
  }
});

// Login Route
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if(!email || !password) return res.status(400).json({ msg: 'Enter credentials' });

    const user = await User.findOne({ email });
    if(!user) return res.status(400).json({ msg: 'Invalid credentials' });

    if(user.status !== 'approved' && user.role !== 'admin')
      return res.status(403).json({ msg: 'Account not approved by admin yet' });

    const isMatch = await bcrypt.compare(password, user.password);
    if(!isMatch) return res.status(400).json({ msg: 'Invalid credentials' });

    const payload = { user: { id: user._id, role: user.role } };
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '12h' });

    res.json({ token, role: user.role, name: user.authorizedPerson || user.username || user.email });
  } catch(err){
    console.error(err);
    res.status(500).send('Server error');
  }
});

module.exports = router;
