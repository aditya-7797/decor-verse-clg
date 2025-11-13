import React, { useEffect, useState } from "react";

export default function AdminDesignMessages() {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/design-messages")
      .then((res) => res.json())
      .then((data) => setMessages(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Messages from Users</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {messages.map((msg) => (
          <div
            key={msg._id}
            className="bg-white shadow-lg rounded-lg overflow-hidden border"
          >
            <img
              src={msg.imageUrl}
              alt="Design"
              className="h-48 w-full object-cover"
            />
            <div className="p-4">
              <h3 className="font-semibold">{msg.username}</h3>
              <p className="text-sm text-gray-600 mb-1">{msg.email}</p>
              <p className="text-sm mb-2">{msg.message}</p>
              <p className="text-xs text-gray-500">
                Sent on: {new Date(msg.createdAt).toLocaleString()}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
