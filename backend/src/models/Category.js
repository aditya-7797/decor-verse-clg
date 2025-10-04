// filepath: c:\Shivam Home Interiors\DecorVerse\backend\src\models\Category.js
const mongoose = require('mongoose');

const CategorySchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true } // Ensure category names are unique
});

module.exports = mongoose.model('Category', CategorySchema);