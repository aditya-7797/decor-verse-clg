const express = require("express");
const multer = require("multer");
const Estimate = require("../models/Estimate");

const router = express.Router();

// Multer setup for buffer storage (not file system)
const storage = multer.memoryStorage();
const upload = multer({ storage });

// GET all estimates (Admin View)
router.get("/", async (req, res) => {
  try {
    const estimates = await Estimate.find().sort({ date: -1 });
    res.status(200).json(estimates);
  } catch (error) {
    console.error("Error fetching estimates:", error);
    res.status(500).json({ message: "Server error" });
  }
});


// POST route to submit estimate data + images
router.post("/", upload.array("referenceImages", 5), async (req, res) => {
  try {
    const { username, email, selectedRooms, selectedUnits, sqft, style, contact } = req.body;

    // Convert stringified arrays if sent as strings
    const rooms = typeof selectedRooms === "string" ? JSON.parse(selectedRooms) : selectedRooms;
    const units = typeof selectedUnits === "string" ? JSON.parse(selectedUnits) : selectedUnits;

    // Prepare image buffers
    const images = req.files.map((file) => ({
      data: file.buffer,
      contentType: file.mimetype,
    }));

    // Create new Estimate document
    const estimate = new Estimate({
      username,
      email,
      selectedRooms: rooms,
      selectedUnits: units,
      sqft,
      style,
      contact,
      referenceImages: images,
    });

    await estimate.save();

    res.status(201).json({ message: "Estimate submitted successfully" });
  } catch (error) {
    console.error("Error saving estimate:", error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
