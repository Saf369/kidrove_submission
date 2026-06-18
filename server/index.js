require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose
  .connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/kidrove')
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch((err) => console.error('❌ MongoDB connection error:', err));

// Enquiry Schema & Model
const enquirySchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, trim: true, lowercase: true },
  phone: { type: String, required: true, trim: true },
  createdAt: { type: Date, default: Date.now },
});

const Enquiry = mongoose.model('Enquiry', enquirySchema);

const { z } = require('zod');

const enquirySchemaZod = z.object({
  name: z.string().min(1, 'All fields (name, email, phone) are required.'),
  email: z.string().min(1, 'All fields (name, email, phone) are required.').email('Please provide a valid email address.'),
  phone: z.string().min(1, 'All fields (name, email, phone) are required.').regex(/^\d{10}$/, 'Phone number must be exactly 10 digits.')
});

// POST /api/enquiry
app.post('/api/enquiry', async (req, res) => {
  try {
    const result = enquirySchemaZod.safeParse(req.body);
    
    if (!result.success) {
      return res.status(400).json({
        success: false,
        error: result.error.errors[0].message,
      });
    }

    const { name, email, phone } = result.data;

    // Save to MongoDB
    const enquiry = new Enquiry({ name, email, phone });
    await enquiry.save();

    return res.status(201).json({
      success: true,
      message: 'Enquiry received!',
    });
  } catch (err) {
    console.error('Error saving enquiry:', err);
    return res.status(500).json({
      success: false,
      error: 'Internal server error. Please try again.',
    });
  }
});



if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, () => {
    console.log(`🚀 Kidrove API server running on port ${PORT}`);
  });
}

module.exports = app;
