import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const AdminChatPage = () => {
  const { userId } = useParams();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const admin = JSON.parse(localStorage.getItem("admin"));

  useEffect(() => {
    fetch(`http://localhost:5000/api/messagechat/${userId}`)
      .then((res) => res.json())
      .then((data) => setMessages(data.messages))
      .catch((err) => console.error(err));
  }, [userId]);

  const sendMessage = async () => {
    await fetch(`http://localhost:5000/api/message/chat/${userId}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        senderId: admin.id,
        senderRole: "admin",
        message: input,
      }),
    });
    setInput("");
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Chat with {userId}</h2>
      <div className="border p-3 h-80 overflow-y-auto mb-3">
        {messages.map((msg, idx) => (
          <div key={idx} className={msg.senderRole === "admin" ? "text-blue-600" : "text-green-600"}>
            <b>{msg.senderRole}:</b> {msg.message}
          </div>
        ))}
      </div>
      <div className="flex gap-2">
        <input
          className="border flex-grow p-2"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button className="bg-blue-600 text-white px-4 rounded" onClick={sendMessage}>
          Send
        </button>
      </div>
    </div>
  );
};

export default AdminChatPage;
