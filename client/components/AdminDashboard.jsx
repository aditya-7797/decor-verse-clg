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
      // If no admin data, redirect to login
      navigate('/admin/login');
    }
  }, [navigate]);

  return (
    <div className="min-h-screen bg-gray-100">
      <AdminNavigation />

      <header className="bg-primary text-white py-12 shadow-md">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-semibold">
              Welcome, {username || 'Admin'}!
            </h1>
            <p className="text-gray-200">
              You're doing great. Keep up the excellent work!
            </p>
          </div>
          <img
            src="https://source.unsplash.com/random/200x200/?portrait"
            alt="Admin Avatar"
            className="rounded-full h-20 w-20 object-cover border-2 border-white"
          />
        </div>
      </header>

      <main className="container mx-auto mt-8 px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* AI Generated Image 1 */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <img
              src="https://source.unsplash.com/random/600x400/?ai,artificialintelligence"
              alt="AI Image 1"
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h2 className="text-xl font-semibold mb-2">AI Insights</h2>
              <p className="text-gray-600">
                Explore the power of AI with these generated insights.
              </p>
            </div>
          </div>

          {/* AI Generated Image 2 */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <img
              src="https://source.unsplash.com/random/600x400/?machinelearning"
              alt="AI Image 2"
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h2 className="text-xl font-semibold mb-2">Machine Learning</h2>
              <p className="text-gray-600">
                Discover the latest trends in machine learning.
              </p>
            </div>
          </div>

          {/* AI Generated Image 3 */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <img
              src="https://source.unsplash.com/random/600x400/?neuralnetworks"
              alt="AI Image 3"
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h2 className="text-xl font-semibold mb-2">Neural Networks</h2>
              <p className="text-gray-600">
                Dive into the world of neural networks and deep learning.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}