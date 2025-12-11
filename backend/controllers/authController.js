const { Admin } = require('../models/Admin');
const { generateToken } = require('../config/jwt');
const { comparePassword, hashPassword } = require('../utils/passwordUtils');
const { sendEmail } = require('../utils/emailService');

// Debug environment variables
console.log('TWILIO_ACCOUNT_SID:', process.env.TWILIO_ACCOUNT_SID);
console.log('TWILIO_AUTH_TOKEN:', process.env.TWILIO_AUTH_TOKEN);
console.log('TWILIO_PHONE_NUMBER:', process.env.TWILIO_PHONE_NUMBER);

// Initialize Twilio client
const twilio = require('twilio')(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);

exports.login = async (req, res) => {
  const { email, password } = req.body;
  const admin = await Admin.findOne({ email });
  if (!admin || !(await comparePassword(password, admin.password))) 
    return res.status(401).json({ error: 'Invalid credentials' });
  const token = generateToken({ id: admin._id });
  res.json({ token });
};

exports.register = async (req, res) => {
  const { email, password, phone } = req.body;
  const existingAdmin = await Admin.findOne({ email });
  if (existingAdmin) return res.status(400).json({ error: 'Admin already exists' });
  const hashedPassword = await hashPassword(password);
  const admin = new Admin({ email, password: hashedPassword, phone });
  await admin.save();
  res.status(201).json({ message: 'Admin registered' });
};

exports.forgotPassword = async (req, res) => {
  const { email } = req.body;
  const admin = await Admin.findOne({ email });
  if (!admin) return res.status(404).json({ error: 'Admin not found' });

  const resetToken = generateToken({ id: admin._id }, { expiresIn: '1h' });
  const resetLink = `http://yourfrontend.com/reset-password?token=${resetToken}`;

  if (admin.phone) {
    try {
      await twilio.messages.create({
        body: `Reset your password: ${resetLink}`,
        from: process.env.TWILIO_PHONE_NUMBER,
        to: admin.phone
      });
    } catch (error) {
      console.error('Error sending SMS:', error.message);
    }
  }

  await sendEmail(admin.email, 'Password Reset Request', `Use this link: ${resetLink}`);
  res.json({ message: 'Reset instructions sent' });
};