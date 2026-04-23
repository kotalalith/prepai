import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import User from './models/User.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import nodemailer from 'nodemailer';
import OTP from './models/OTP.js';
import Analysis from './models/Analysis.js';

dotenv.config();
const app = express();

// Middleware (Must be before routes)
app.use(cors({
  origin: ['http://localhost:5173', 'http://127.0.0.1:5173'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS']
}));
app.use(express.json());

// Nodemailer Transporter
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// AUTH ROUTES
app.post('/api/auth/signup', async (req, res) => {
  try {
    const { firstName, lastName, email, password } = req.body;
    
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ error: 'User already exists' });

    // Generate 6-digit OTP
    const generatedOtp = Math.floor(100000 + Math.random() * 900000).toString();
    
    // Save OTP to DB
    await OTP.deleteOne({ email }); // Remove any old OTPs
    const newOtp = new OTP({ email, otp: generatedOtp });
    await newOtp.save();

    // Send Email
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Verify your PrepAI Account',
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px; background: #f4f4f4;">
          <h2 style="color: #4F6BFF;">Welcome to PrepAI!</h2>
          <p>Your verification code is:</p>
          <div style="font-size: 32px; font-weight: bold; color: #000; letter-spacing: 5px; margin: 20px 0;">
            ${generatedOtp}
          </div>
          <p>This code will expire in 10 minutes.</p>
        </div>
      `
    };

    transporter.sendMail(mailOptions, (error, info) => {
      if (error) {
        console.error('Email error:', error);
        return res.status(500).json({ error: 'Failed to send OTP email' });
      }
      res.status(200).json({ message: 'OTP sent to email' });
    });

  } catch (error) {
    res.status(500).json({ error: 'Something went wrong during signup' });
  }
});

app.post('/api/auth/verify-otp', async (req, res) => {
  try {
    const { firstName, lastName, email, password, otp } = req.body;

    const otpRecord = await OTP.findOne({ email, otp });
    if (!otpRecord) return res.status(400).json({ error: 'Invalid or expired OTP' });

    // Hash password and save user
    const hashedPassword = await bcrypt.hash(password, 12);
    const newUser = new User({
      firstName,
      lastName,
      email,
      password: hashedPassword
    });

    await newUser.save();
    await OTP.deleteOne({ email }); // Cleanup

    const token = jwt.sign({ email: newUser.email, id: newUser._id }, process.env.JWT_SECRET || 'secret', { expiresIn: '7d' });
    res.status(201).json({ result: newUser, token });
  } catch (error) {
    res.status(500).json({ error: 'Verification failed' });
  }
});
const PORT = process.env.PORT || 5000;

// MongoDB Connection
const mongoURI = process.env.MONGODB_URI;

mongoose.connect(mongoURI)
  .then(() => console.log('✅ MongoDB connected successfully'))
  .catch(err => console.error('❌ MongoDB connection error:', err));

// Mongoose Schema
const savedItemSchema = new mongoose.Schema({
  name: String,
  type: String,
  content: mongoose.Schema.Types.Mixed,
  timestamp: { type: Date, default: Date.now }
});

const SavedItem = mongoose.model('SavedItem', savedItemSchema);

// Role Schema
const roleSchema = new mongoose.Schema({
  title: String,
  category: String,
  description: String,
  roadmap: [{
    level: String,
    topics: [String]
  }],
  questions: {
    beginner: [String],
    intermediate: [String],
    advanced: [String]
  }
});

const JobRole = mongoose.model('JobRole', roleSchema);

app.post('/api/analysis', async (req, res) => {
  try {
    const { userId, role, score, level, skills, questions, recommendations } = req.body;
    const newAnalysis = new Analysis({ userId, role, score, level, skills, questions, recommendations });
    await newAnalysis.save();
    res.status(201).json(newAnalysis);
  } catch (error) {
    res.status(500).json({ error: 'Failed to save analysis' });
  }
});

app.get('/api/analysis/:userId', async (req, res) => {
  try {
    const analyses = await Analysis.find({ userId: req.params.userId }).sort({ timestamp: -1 });
    res.json(analyses);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch analysis history' });
  }
});

// API Routes
app.get('/api/roles', async (req, res) => {
  try {
    const roles = await JobRole.find({}, 'title category description');
    res.json(roles);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch roles' });
  }
});

app.get('/api/roles/:id', async (req, res) => {
  try {
    const role = await JobRole.findById(req.params.id);
    res.json(role);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch role details' });
  }
});

app.post('/api/save', async (req, res) => {
  try {
    const { name, type, content } = req.body;
    const newItem = new SavedItem({ name, type, content });
    await newItem.save();
    res.status(201).json({ message: 'Item saved successfully!', item: newItem });
  } catch (error) {
    res.status(500).json({ error: 'Failed to save item' });
  }
});

app.get('/api/saved', async (req, res) => {
  try {
    const items = await SavedItem.find().sort({ timestamp: -1 });
    res.json(items);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch items' });
  }
});

app.delete('/api/saved/:id', async (req, res) => {
  try {
    await SavedItem.findByIdAndDelete(req.params.id);
    res.json({ message: 'Item deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete item' });
  }
});


app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ error: 'User not found' });

    const isPasswordCorrect = await bcrypt.compare(password, user.password);
    if (!isPasswordCorrect) return res.status(400).json({ error: 'Invalid credentials' });

    const token = jwt.sign({ email: user.email, id: user._id }, process.env.JWT_SECRET || 'secret', { expiresIn: '7d' });
    
    res.status(200).json({ result: user, token });
  } catch (error) {
    res.status(500).json({ error: 'Something went wrong during login' });
  }
});

app.put('/api/user/update/:id', async (req, res) => {
  try {
    const { firstName, lastName, email, password, picture } = req.body;
    const updateData = { firstName, lastName, email, picture };
    
    if (password) {
      updateData.password = await bcrypt.hash(password, 12);
    }

    const updatedUser = await User.findByIdAndUpdate(req.params.id, updateData, { new: true });
    res.status(200).json({ result: updatedUser });
  } catch (error) {
    res.status(500).json({ error: 'Profile update failed' });
  }
});

app.post('/api/auth/google', async (req, res) => {
  try {
    const { email, firstName, lastName, picture } = req.body;
    
    let user = await User.findOne({ email });
    
    if (!user) {
      // Create new user if they don't exist
      user = new User({
        email,
        firstName,
        lastName,
        password: await bcrypt.hash(Math.random().toString(36), 12), // Dummy password
        picture: picture // New field
      });
      await user.save();
    }

    const token = jwt.sign({ email: user.email, id: user._id }, process.env.JWT_SECRET || 'secret', { expiresIn: '7d' });
    res.status(200).json({ result: user, token });
  } catch (error) {
    res.status(500).json({ error: 'Google login failed' });
  }
});

// Basic Route
app.get('/', (req, res) => {
  res.send('PrepAi Backend is running...');
});

app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});
