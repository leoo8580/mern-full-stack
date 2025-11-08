import express from 'express';
import User from '../models/User.js';
import auth from '../middleware/authMiddleware.js';
import roleAuth from '../middleware/roleMiddleware.js';
const router = express.Router();

// GET all users (admin only)
router.get('/', auth, roleAuth(['admin']), async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET single user
router.get('/:id', auth, async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if(!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// CREATE user (admin only)
router.post('/', auth, roleAuth(['admin']), async (req, res) => {
  try {
    const { full_name, email, username, password, role } = req.body;
    const exists = await User.findOne({ $or: [{ email }, { username }] });
    if (exists) return res.status(400).json({ message: 'Email or username already in use' });
    const bcrypt = await import('bcryptjs');
    const hashed = await bcrypt.hash(password || 'password123', 10);
    const user = await User.create({ full_name, email, username, password: hashed, role: role || 'user' });
    res.status(201).json({ message: 'User created', user: { id: user._id, username: user.username } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// UPDATE user (admin only)
router.put('/:id', auth, roleAuth(['admin']), async (req, res) => {
  try {
    const updates = { ...req.body };
    if(updates.password) {
      const bcrypt = await import('bcryptjs');
      updates.password = await bcrypt.hash(updates.password, 10);
    }
    const user = await User.findByIdAndUpdate(req.params.id, updates, { new: true }).select('-password');
    res.json({ message: 'User updated', user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE user (admin only)
router.delete('/:id', auth, roleAuth(['admin']), async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: 'User deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
