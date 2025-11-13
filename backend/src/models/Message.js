const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      required: true, // The user involved in the chat session
    },
    senderId: {
      type: String,
      required: true, // Either userId or adminId
    },
    receiverId: {
      type: String,
      required: true, // The opposite party’s ID
    },
    senderRole: {
      type: String,
      enum: ["user", "admin"],
      required: true,
    },
    message: {
      type: String,
      required: true,
    },
    // Optional but useful fields for admin dashboard display
    senderName: {
      type: String,
    },
    senderEmail: {
      type: String,
    },
  },
  { timestamps: true }
);

// Create index to optimize fetching by userId
messageSchema.index({ userId: 1, createdAt: 1 });

module.exports = mongoose.model("Message", messageSchema);
