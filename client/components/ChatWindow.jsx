import React, { useEffect, useState } from "react";
import { io } from "socket.io-client";
import axios from "axios";

const socket = io("http://localhost:5000");

export default function ChatWindow({ userId, adminId, role }) {
  const [messages, setMessages] = useState([]);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    socket.emit("joinRoom", userId);
    fetchMessages();

    socket.on("receiveMessage", (message) => {
      setMessages((prev) => [...prev, message]);
    });

    return () => socket.off("receiveMessage");
  }, []);

  const fetchMessages = async () => {
    const res = await axios.get(`http://localhost:5000/api/messages/${userId}/${adminId}`);
    setMessages(res.data);
  };

  const sendMessage = () => {
    if (!msg.trim()) return;
    const data = { senderId: userId, receiverId: adminId, message: msg, senderRole: role };
    socket.emit("sendMessage", data);
    setMessages((prev) => [...prev, data]);
    setMsg("");
  };

  return (
    <div className="flex flex-col h-[80vh] w-[400px] border rounded-xl p-4 bg-white">
      <h2 className="text-xl font-bold mb-2 text-center">Chat</h2>
      <div className="flex-grow overflow-y-auto p-2 bg-gray-50 rounded-md">
        {messages.map((m, i) => (
          <div
            key={i}
            className={`my-2 p-2 rounded-md max-w-[70%] ${
              m.senderRole === role
                ? "bg-blue-500 text-white ml-auto"
                : "bg-gray-300 text-black mr-auto"
            }`}
          >
            {m.message}
          </div>
        ))}
      </div>

      <div className="flex mt-2">
        <input
          type="text"
          value={msg}
          onChange={(e) => setMsg(e.target.value)}
          className="flex-grow border rounded-l-md px-3 py-2"
          placeholder="Type a message..."
        />
        <button
          onClick={sendMessage}
          className="bg-blue-500 text-white px-4 rounded-r-md"
        >
          Send
        </button>
      </div>
    </div>
  );
}
