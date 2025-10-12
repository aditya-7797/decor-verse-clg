const mongoose = require("mongoose");

const estimateSchema = new mongoose.Schema({
  username: String,
  email: String,
  selectedRooms: [String],
  selectedUnits: [String],
  sqft: String,
  style: String,
  contact: String,
  date: { type: Date, default: Date.now },
  referenceImages: [
    {
      data: Buffer,
      contentType: String,
    },
  ],
});

module.exports = mongoose.model("Estimate", estimateSchema);
