// routes/designMessages.js
const express = require("express");
const DesignMessage = require("../models/DesignMessage");

const router = express.Router();

// ✅ POST route - user sends message
router.post("/", async (req, res) => {
  try {
    const { username, email, designId, imageUrl, message } = req.body;

    if (!username || !email || !designId || !imageUrl || !message) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newMsg = new DesignMessage({ username, email, designId, imageUrl, message });
    await newMsg.save();

    res.status(201).json({ message: "Message sent successfully", newMsg });
  } catch (error) {
    console.error("Error sending message:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// ✅ GET route - admin fetches all messages
router.get("/", async (req, res) => {
  try {
    const messages = await DesignMessage.find().sort({ createdAt: -1 });
    res.json(messages);
  } catch (error) {
    console.error("Error fetching messages:", error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
