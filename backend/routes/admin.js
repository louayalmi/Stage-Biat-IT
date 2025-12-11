const express = require('express');
const router = express.Router();
const { Admin, AdminLogin } = require('../models/admin.model');
const auth = require('../middleware/auth');

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const admin = await Admin.findOne({ email });
  if (!admin || admin.password !== password) return res.status(401).json({ error: 'Invalid credentials' });
  const token = jwt.sign({ id: admin._id }, process.env.JWT_SECRET);
  res.json({ token });
});

router.get('/profile', auth, async (req, res) => {
  const admin = await Admin.findById(req.user.id);
  if (!admin) return res.status(404).json({ error: 'Admin not found' });
  res.json(admin);
});

module.exports = router;