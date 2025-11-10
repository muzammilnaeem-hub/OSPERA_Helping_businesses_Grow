const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const User = require('../models/User');

// Get all pending users
router.get('/pending', auth, async (req, res) => {
  if(req.user.role !== 'admin') return res.status(403).json({ msg:'Forbidden' });

  const pendings = await User.find({ status:'pending' });
  res.json(pendings);
});

// Approve a user
router.post('/approve/:id', auth, async (req, res) => {
  if(req.user.role !== 'admin') return res.status(403).json({ msg:'Forbidden' });

  const user = await User.findById(req.params.id);
  if(!user) return res.status(404).json({ msg:'User not found' });

  user.status = 'approved';
  await user.save();
  res.json({ msg: 'User approved' });
});

// Reject a user
router.post('/reject/:id', auth, async (req, res) => {
  if(req.user.role !== 'admin') return res.status(403).json({ msg:'Forbidden' });

  const user = await User.findById(req.params.id);
  if(!user) return res.status(404).json({ msg:'User not found' });

  user.status = 'rejected';
  await user.save();
  res.json({ msg: 'User rejected' });
});

module.exports = router;
