// server.js
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const http = require("http");
const { Server } = require("socket.io");

// Route imports
const requirementsRoutes = require("./src/routes/requirements");
const reviewRoutes = require("./src/routes/reviewRoutes");
const contactRoutes = require("./src/routes/contactRoutes");
const authRoutes = require("./src/routes/auth");
const designsRoutes = require("./src/routes/designs");
const estimateRoutes = require("./src/routes/estimate");
const messageRoutes = require("./src/routes/messageRoutes");
const designMessagesRoutes = require("./src/routes/designMessages");

// Chat socket setup
const setupChatSocket = require("./src/socket/chatSocket");

// SMTP mailer
const { sendPasswordResetEmail } = require("./src/utils/email");

dotenv.config();

const app = express();
const server = http.createServer(app); // HTTP server for Socket.io
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
const mongoUri = process.env.MONGO_URI;
mongoose
  .connect(mongoUri, { dbName: process.env.MONGO_DB_NAME || undefined })
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err.message));

// Routes
app.get("/", (req, res) => res.send("API Running"));
app.use("/api/auth", authRoutes);
app.use("/api/requirements", requirementsRoutes);
app.use("/api/designs", designsRoutes);
app.use("/api/estimate", estimateRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/message", messageRoutes);
app.use("/api/design_messages", designMessagesRoutes);


// Example test route for sending password reset email
app.post("/api/test-email", async (req, res) => {
  const { to, resetUrl } = req.body;
  try {
    const info = await sendPasswordResetEmail({ to, resetUrl });
    res.status(200).json({ message: "Email sent", info });
  } catch (err) {
    res.status(500).json({ message: "Failed to send email", error: err.message });
  }
});

// Initialize chat socket service
setupChatSocket(server);

// Start server
server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
