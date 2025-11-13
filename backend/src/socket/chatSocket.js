// src/socket/chatSocket.js
const { Server } = require("socket.io");

function setupChatSocket(server) {
  const io = new Server(server, {
    cors: {
      origin: "*", // Replace "*" with your frontend URL for better security
      methods: ["GET", "POST"],
    },
  });

  io.on("connection", (socket) => {
    console.log("🟢 User connected:", socket.id);

    // Join specific chat room
    socket.on("joinRoom", (roomId) => {
      socket.join(roomId);
      console.log(`📥 User ${socket.id} joined room ${roomId}`);
    });

    // Receive & broadcast messages
    socket.on("sendMessage", (data) => {
      const { roomId, message } = data;
      io.to(roomId).emit("receiveMessage", { message, sender: socket.id });
    });

    socket.on("disconnect", () => {
      console.log("🔴 User disconnected:", socket.id);
    });
  });
}

module.exports = setupChatSocket;
