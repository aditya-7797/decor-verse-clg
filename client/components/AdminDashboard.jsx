import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminNavigation from './Admin_Navigation';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');

  useEffect(() => {
    const adminData = JSON.parse(localStorage.getItem('admin'));
    if (adminData && adminData.username) {
      setUsername(adminData.username);
    } else {
      navigate('/admin/login');
    }
  }, [navigate]);

  const actions = [
    { name: 'Add Products', route: '/admin/add_product' },
    { name: 'View Contact Requests', route: '/admin/contact-requests' },
    { name: 'View Estimate Requests', route: '/admin/estimate-requests' },
    { name: 'View Design Requests', route: '/admin/design-requests' },
    { name: 'Manage Employees', route: '/admin/employees' },
  ];

  return (
    <>
      <AdminNavigation />
      <div className="min-h-screen bg-white text-black pt-20"> 
        {/* 👆 Added pt-20 to push content below the navigation bar */}

        {/* Header */}
        <header className="bg-black text-white py-10 shadow-md">
          <div className="container mx-auto px-6">
            <h1 className="text-4xl font-bold">
              Welcome, {username || 'Admin'}!
            </h1>
            <p className="text-gray-300 mt-2 text-lg">
              Manage your dashboard efficiently with quick access below.
            </p>
          </div>
        </header>

        {/* Action Buttons */}
        <main className="container mx-auto mt-12 px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {actions.map((action) => (
              <button
                key={action.name}
                onClick={() => navigate(action.route)}
                className="border-2 border-black text-black hover:bg-black hover:text-white transition-all duration-300 rounded-xl py-6 text-lg font-semibold tracking-wide shadow-sm hover:shadow-md"
              >
                {action.name}
              </button>
            ))}
          </div>
        </main>
      </div>
    </>
  );
}
