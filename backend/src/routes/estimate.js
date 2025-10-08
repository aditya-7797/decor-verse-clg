const express = require("express");
const Estimate = require("../models/Estimate");

const router = express.Router();

// POST route to submit estimate data
router.post("/", async (req, res) => {
  try {
    const estimate = new Estimate(req.body);
    await estimate.save();
    res.status(201).json({ message: "Estimate submitted successfully" });
  } catch (error) {
    console.error("Error saving estimate:", error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
