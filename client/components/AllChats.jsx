import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const AdminDashboard = () => {
  const [chats, setChats] = useState([]);
  const navigate = useNavigate();
  const admin = JSON.parse(localStorage.getItem("admin"));

  useEffect(() => {
    fetch("http://localhost:5000/api/message/chats")
      .then((res) => res.json())
      .then((data) => setChats(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="p-4 grid grid-cols-3 gap-4">
      {chats.map((chat) => (
        <div
          key={chat.userId}
          className="p-4 border rounded-lg shadow-md cursor-pointer hover:bg-gray-100"
          onClick={() => navigate(`/admin/chats/${chat.userId}`)}
        >
          <h2 className="font-bold">{chat.userName}</h2>
          <p>{chat.userEmail}</p>
        </div>
      ))}
    </div>
  );
};

export default AdminDashboard;
