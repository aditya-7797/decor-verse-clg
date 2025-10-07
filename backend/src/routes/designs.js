const express = require('express');
const router = express.Router();
const multer = require('multer');
const SubmitDesign = require('../models/Submit_Design');

// Configure multer for memory storage
const storage = multer.memoryStorage();
const upload = multer({ 
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Not an image! Please upload an image.'), false);
    }
  }
});

// GET designs by category
router.get('/category/:category', async (req, res) => {
  try {
    const category = req.params.category;
    const designs = await SubmitDesign.find({ category });
    
    // Transform the designs to include base64 images
    const designsWithImages = designs.map(design => ({
      _id: design._id,
      username: design.username,
      designname: design.designname,
      description: design.description,
      category: design.category,
      imageUrl: `data:${design.img1.contentType};base64,${design.img1.data.toString('base64')}`
    }));

    res.json(designsWithImages);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET all designs with pagination
router.get('/', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 9;
    const skip = (page - 1) * limit;

    const designs = await SubmitDesign.find()
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    const total = await SubmitDesign.countDocuments();

    // Transform the designs to include base64 images
    const designsWithImages = designs.map(design => ({
      _id: design._id,
      username: design.username,
      designname: design.designname,
      description: design.description,
      category: design.category,
      imageUrl: `data:${design.img1.contentType};base64,${design.img1.data.toString('base64')}`
    }));

    res.json({
      designs: designsWithImages,
      currentPage: page,
      totalPages: Math.ceil(total / limit),
      totalDesigns: total
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST submit design
router.post('/submit', upload.single('image'), async (req, res) => {
  try {
    // Add debug logging
    console.log('Received form data:', req.body);
    console.log('Received file:', req.file ? 'Yes' : 'No');

    if (!req.file) {
      return res.status(400).json({ message: 'Please upload an image' });
    }

    const design = new SubmitDesign({
      username: req.body.username,
      email: req.body.email,
      designname: req.body.designname,
      description: req.body.description,
      category: req.body.category,
      img1: {
        data: req.file.buffer,
        contentType: req.file.mimetype
      }
    });

    const newDesign = await design.save();
    res.status(201).json({
      message: 'Design submitted successfully',
      design: {
        _id: newDesign._id,
        username: newDesign.username,
        designname: newDesign.designname,
        description: newDesign.description,
        category: newDesign.category
      }
    });
  } catch (err) {
    console.error('Design submission error:', err);
    res.status(400).json({ message: err.message });
  }
});

// GET single design by ID
router.get('/:id', async (req, res) => {
  try {
    const design = await SubmitDesign.findById(req.params.id);
    if (!design) {
      return res.status(404).json({ message: 'Design not found' });
    }

    res.json({
      _id: design._id,
      username: design.username,
      designname: design.designname,
      description: design.description,
      category: design.category,
      imageUrl: `data:${design.img1.contentType};base64,${design.img1.data.toString('base64')}`
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;