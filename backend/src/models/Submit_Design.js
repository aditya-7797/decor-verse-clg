const mongoose = require('mongoose');

const SubmitDesignSchema = new mongoose.Schema({
  username: { 
    type: String, 
    required: true,
    trim: true
  },
  email: { 
    type: String, 
    required: true,
    trim: true,
    lowercase: true,
  },
  designname: { 
    type: String, 
    required: true,
    trim: true
  },
  description: { 
    type: String,
    trim: true 
  },
  category: { 
    type: String,
    required: true,
    trim: true
  },
  img1: {
    data: { 
      type: Buffer,
      required: [true, 'Image data is required']
    },
    contentType: { 
      type: String,
      required: [true, 'Image content type is required']
    }
  }
}, { 
  timestamps: true 
});

module.exports = mongoose.model("Submit_Design", SubmitDesignSchema);