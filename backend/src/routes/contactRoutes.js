const express = require("express");
const Contact = require("../models/Contact.js");

const router = express.Router();

// 📩 POST route - Submit a contact request
router.post("/", async (req, res) => {
  try {
    const newContact = new Contact(req.body);
    await newContact.save();
    res.status(201).json({ message: "Contact request submitted successfully!" });
  } catch (error) {
    console.error("Error submitting contact:", error);
    res.status(500).json({ error: "Failed to submit contact request." });
  }
});

// 📜 GET route - Fetch all contact requests
router.get("/", async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ date: -1 });
    res.status(200).json(contacts);
  } catch (error) {
    console.error("Error fetching contacts:", error);
    res.status(500).json({ error: "Failed to fetch contact requests." });
  }
});

module.exports = router; // ✅ CommonJS export
