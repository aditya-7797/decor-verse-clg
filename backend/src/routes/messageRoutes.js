const express = require("express");
const Message = require("../models/Message.js");
const router = express.Router();

/**
 * @route   GET /api/messages/chats
 * @desc    Get all unique chat sessions (distinct users)
 * @access  Admin only
 */
router.get("/chats", async (req, res) => {
  try {
    // Get all distinct user sessions from messages collection
    const chats = await Message.aggregate([
      {
        $group: {
          _id: "$senderId",
          userName: { $first: "$senderName" },
          userEmail: { $first: "$senderEmail" },
        },
      },
      { $project: { _id: 0, userId: "$_id", userName: 1, userEmail: 1 } },
    ]);

    res.json(chats);
  } catch (error) {
    console.error("Error fetching chat sessions:", error);
    res.status(500).json({ message: "Failed to fetch chat sessions" });
  }
});

/**
 * @route   GET /api/messages/chat/:userId
 * @desc    Get all messages for a specific user (for admin view)
 * @access  Admin/User
 */
router.get("/chat/:userId", async (req, res) => {
  const { userId } = req.params;

  try {
    const messages = await Message.find({ userId }).sort({ createdAt: 1 });
    res.json({ messages });
  } catch (error) {
    console.error("Error fetching messages for user:", error);
    res.status(500).json({ message: "Failed to fetch messages" });
  }
});

/**
 * @route   POST /api/messages/chat/:userId
 * @desc    Send a new message (admin or user)
 * @access  Admin/User
 */
router.post("/chat/:userId", async (req, res) => {
  const { userId } = req.params;
  const { senderId, senderRole, message } = req.body;

  try {
    const newMessage = new Message({
      userId,
      senderId,
      senderRole,
      message,
      createdAt: new Date(),
    });

    await newMessage.save();
    res.status(201).json(newMessage);
  } catch (error) {
    console.error("Error sending message:", error);
    res.status(500).json({ message: "Failed to send message" });
  }
});

/**
 * @route   GET /api/messages/:userId/:adminId
 * @desc    (Old route) Fetch conversation between user and specific admin
 * @access  User/Admin
 */
router.get("/:userId/:adminId", async (req, res) => {
  const { userId, adminId } = req.params;
  try {
    const messages = await Message.find({
      $or: [
        { senderId: userId, receiverId: adminId },
        { senderId: adminId, receiverId: userId },
      ],
    }).sort({ createdAt: 1 });

    res.json(messages);
  } catch (error) {
    console.error("Error fetching messages:", error);
    res.status(500).json({ error: "Failed to fetch messages" });
  }
});

module.exports = router;
