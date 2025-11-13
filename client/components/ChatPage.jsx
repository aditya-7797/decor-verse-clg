import React, { useEffect, useState } from "react";
import ChatWindow from "./ChatWindow";

export default function ChatPage() {
  const [userData, setUserData] = useState(null);
  const [adminData, setAdminData] = useState(null);
  const [role, setRole] = useState(null);

  useEffect(() => {
    // Retrieve user and admin info from localStorage
    const user = JSON.parse(localStorage.getItem("user"));
    const admin = JSON.parse(localStorage.getItem("admin"));

    if (user && !admin) {
      setUserData(user);
      setRole("user");
    } else if (admin) {
      setAdminData(admin);
      setRole("admin");
    }
  }, []);

  if (!role) {
    return (
      <div className="flex justify-center items-center h-screen text-gray-700 text-lg">
        Loading chat...
      </div>
    );
  }

  // Determine IDs based on who is logged in
  const userId = role === "user" ? userData?.id : userData?.id || ""; 
  const adminId = role === "admin" ? adminData?.id : adminData?.id || ""; 

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <ChatWindow
        userId={role === "admin" ? userData?.id : userData?.id}
        adminId={role === "admin" ? adminData?.id : adminData?.id}
        role={role}
      />
    </div>
  );
}
