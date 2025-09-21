const express = require('express');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const User = require('../models/User');
const Admin = require('../models/Admin'); // Make sure you create Admin model
const { sendPasswordResetEmail } = require('../utils/email');

const router = express.Router();

function generateToken(account) {
  return jwt.sign({
    id: account._id,
    email: account.email,
    name: account.name || account.username,
    role: account.role || 'user'
  }, process.env.JWT_SECRET || 'dev_secret', { expiresIn: '7d' });
}



// ====================== USER ROUTES ======================
router.post('/signup', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email and password are required' });
    }
    const existing = await User.findOne({ email });
    if (existing) return res.status(409).json({ message: 'Email already in use' });
    const user = await User.create({ name, email, password });
    const token = generateToken(user);
    res.status(201).json({ token, user: { id: user._id, name: user.name, email: user.email } });
  } catch (err) {
    res.status(500).json({ message: 'Signup failed', error: err.message });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'Email and password are required' });
    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });
    const isMatch = await user.comparePassword(password);
    if (!isMatch) return res.status(401).json({ message: 'Invalid credentials' });
    const token = generateToken(user);
    res.json({ token, user: { id: user._id, name: user.name, email: user.email } });
  } catch (err) {
    res.status(500).json({ message: 'Login failed', error: err.message });
  }
});

// ====================== ADMIN ROUTES ======================
router.post('/admin_signup', async (req, res) => {
  try {
    const { username, email, password, designation } = req.body;
    if (!username || !email || !password || !designation) {
      return res.status(400).json({ message: 'Username, email, password, and designation are required' });
    }
    const existing = await Admin.findOne({ email });
    if (existing) return res.status(409).json({ message: 'Admin email already in use' });
    const admin = await Admin.create({ username, email, password, designation, role: 'admin' });
    const token = generateToken(admin);
    res.status(201).json({ 
      token, 
      admin: { id: admin._id, username: admin.username, email: admin.email, designation: admin.designation } 
    });
  } catch (err) {
    res.status(500).json({ message: 'Admin signup failed', error: err.message });
  }
});

router.post('/admin_login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'Email and password are required' });
    const admin = await Admin.findOne({ email });
    if (!admin) return res.status(401).json({ message: 'Invalid credentials' });
    const isMatch = await admin.comparePassword(password);
    if (!isMatch) return res.status(401).json({ message: 'Invalid credentials' });
    const token = generateToken(admin);
    res.json({ 
      token, 
      admin: { id: admin._id, username: admin.username, email: admin.email, designation: admin.designation } 
    });
  } catch (err) {
    res.status(500).json({ message: 'Admin login failed', error: err.message });
  }
});

// ====================== FORGOT PASSWORD ======================
router.post('/forgot-password', async (req, res) => {
  try {
    const { email, origin } = req.body;
    if (!email) {
      return res.status(400).json({ message: 'Email is required' });
    }

    // Check in both User and Admin
    let account = await User.findOne({ email });
    let accountType = 'user';
    if (!account) {
      account = await Admin.findOne({ email });
      accountType = 'admin';
    }

    if (account) {
      const resetToken = crypto.randomBytes(32).toString('hex');
      const resetTokenHash = crypto.createHash('sha256').update(resetToken).digest('hex');

      account.resetPasswordToken = resetTokenHash;
      account.resetPasswordExpires = Date.now() + 1000 * 60 * 15; // 15 minutes
      await account.save();

      const baseUrl = origin || process.env.CLIENT_URL || 'http://localhost:5173';
      const resetUrl = `${baseUrl}/reset-password?token=${resetToken}&email=${encodeURIComponent(email)}&type=${accountType}`;

      try {
        await sendPasswordResetEmail({ to: email, resetUrl });
        console.log(`Password reset email sent to ${email}`);
      } catch (mailErr) {
        console.error('Error sending reset email:', mailErr.message);
      }
    }

    return res.json({ message: 'If the email exists, a reset link will be sent' });
  } catch (err) {
    console.error('Forgot password error:', err);
    return res.status(500).json({ message: 'Failed to process request' });
  }
});

// ====================== RESET PASSWORD ======================
router.post('/reset-password', async (req, res) => {
  try {
    const { token, email, password } = req.body;
    if (!token || !email || !password) {
      return res.status(400).json({ message: 'Missing fields' });
    }

    const tokenHash = crypto.createHash('sha256').update(token).digest('hex');

    // Try User first, then Admin
    let account = await User.findOne({
      email,
      resetPasswordToken: tokenHash,
      resetPasswordExpires: { $gt: Date.now() },
    });

    if (!account) {
      account = await Admin.findOne({
        email,
        resetPasswordToken: tokenHash,
        resetPasswordExpires: { $gt: Date.now() },
      });
    }

    if (!account) {
      return res.status(400).json({ message: 'Invalid or expired token' });
    }

    account.password = password; // hashed in pre-save middleware
    account.resetPasswordToken = undefined;
    account.resetPasswordExpires = undefined;
    await account.save();

    return res.json({ message: 'Password has been reset successfully' });
  } catch (err) {
    console.error('Reset password error:', err);
    return res.status(500).json({ message: 'Failed to reset password' });
  }
});

module.exports = router;
