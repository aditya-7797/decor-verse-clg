// filepath: c:\Shivam Home Interiors\DecorVerse\backend\src\models\Submit_Design.js
const mongoose = require('mongoose');

const SubmitDesignSchema = new mongoose.Schema({
  username: { type: String, required: true },
  email: { type: String, required: true },
  designname: { type: String, required: true },
  description: { type: String },
  category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true }, // Reference to Category model
  img1: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model("Submit_Design", SubmitDesignSchema);