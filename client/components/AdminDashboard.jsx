import React from 'react';
import AdminNavigation from './Admin_Navigation';

export default function AdminDashboard() {
  const admin = JSON.parse(localStorage.getItem('admin')) || {};

  return (
    <>
    <AdminNavigation/>
    
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold mb-4">Welcome, {admin.username}</h1>
      <p className="mb-6">Role: {admin.designation}</p>
      <div className="grid grid-cols-3 gap-4">
        <div className="p-4 bg-white rounded shadow">Manage Users</div>
        <div className="p-4 bg-white rounded shadow">Manage Tasks</div>
        <div className="p-4 bg-white rounded shadow">Reports</div>
      </div>
    </div>
    </>
  );
}
