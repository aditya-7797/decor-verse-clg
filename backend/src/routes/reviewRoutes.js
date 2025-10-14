const express = require("express");
const router = express.Router();
const Review = require("../models/Review");

// POST - Submit a review
router.post("/", async (req, res) => {
  try {
    const newReview = new Review(req.body);
    await newReview.save();
    res.status(201).json({ message: "Review submitted successfully" });
  } catch (error) {
    console.error("Error saving review:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// GET - Fetch all reviews
router.get("/", async (req, res) => {
  try {
    const reviews = await Review.find().sort({ date: -1 }); // Latest first
    res.status(200).json(reviews);
  } catch (error) {
    console.error("Error fetching reviews:", error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
