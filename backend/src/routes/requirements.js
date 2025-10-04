console.log("✅ requirements.js route file loaded");

const express = require("express");
const Requirement = require("../models/Requirements");
const router = express.Router();

router.post("/submit", async (req, res) => {
  console.log("✅ POST /api/requirements/submit hit");

  try {
    console.log("Request Body:", req.body); // Debug: Log the request body

    const { username, email, contactNo, siteLocation, moodboards, units, notes } = req.body;

    // Debug: Check if required fields are present
    if (!username || !email || !contactNo || !siteLocation) {
      console.error("Missing required fields");
      return res.status(400).json({ error: "Missing required fields" });
    }

    const newRequirement = new Requirement({
      username,
      email,
      contactNo,
      siteLocation,
      notes,
      moodboards,
      units,
    });

    console.log("New Requirement Object:", newRequirement); // Debug: Log the new requirement object

    await newRequirement.save();

    console.log("Requirement saved successfully"); // Debug: Log success message
    res.status(201).json({ message: "Requirement stored successfully", data: newRequirement });
  } catch (error) {
    console.error("Error saving requirement:", error); // Log the full error
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;