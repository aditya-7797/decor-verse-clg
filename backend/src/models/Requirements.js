
const mongoose = require('mongoose');

const RequirementsSchema = new mongoose.Schema({
  username: { type: String, required: true },
  email: { type: String, required: true },
  contactNo: { type: String, required: true },
  siteLocation: { type: String, required: true },
  notes: { type: String },
  moodboards: { type: [String], default: [] },
  units: { type: [String], default: [] },
}, { timestamps: true });

module.exports = mongoose.model("Requirements", RequirementsSchema);
