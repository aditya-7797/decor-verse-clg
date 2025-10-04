const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const Category = require('../models/Category');
const SubmitDesign = require('../models/Submit_Design');

// GET all categories
router.get('/categories', async (req, res) => {
  try {
    const categories = await Category.find();
    res.json(categories);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST a new category
router.post('/categories', async (req, res) => {
  const category = new Category({
    name: req.body.name
  });

  try {
    const newCategory = await category.save();
    res.status(201).json(newCategory);
  } catch (err) {
    if (err.code === 11000) {
      // MongoDB duplicate key error (category name already exists)
      return res.status(400).json({ message: 'Category name already exists.' });
    }
    res.status(400).json({ message: err.message });
  }
});

// POST a new design
router.post('/submit', async (req, res) => {
  const design = new SubmitDesign({
    username: req.body.username,
    email: req.body.email,
    designname: req.body.designname,
    description: req.body.description,
    category: req.body.category,
    img1: req.body.img1
  });

  try {
    const newDesign = await design.save();
    res.status(201).json(newDesign);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;