import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Star } from 'lucide-react';

export default function ReviewsSection() {
  const [reviews, setReviews] = useState([]);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    rating: '',
    review: ''
  });

  // Fetch all reviews on mount
  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/reviews');
      setReviews(res.data);
    } catch (error) {
      console.error('Error fetching reviews:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/reviews', formData);
      setFormData({ username: '', email: '', rating: '', review: '' });
      fetchReviews(); // Refresh the list after submission
    } catch (error) {
      console.error('Error submitting review:', error);
    }
  };

  return (
    <section className="bg-white text-black py-16">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-10">
        
        {/* Left Side - Display Reviews */}
        <div>
          <h2 className="text-4xl font-bold mb-8 border-b-4 border-black inline-block pb-2">
            Our Happy Customers
          </h2>

          {reviews.length === 0 ? (
            <p className="text-gray-600 italic mt-6">
              No reviews yet. Be the first to share your experience!
            </p>
          ) : (
            <div className="space-y-8">
              {reviews.map((r) => (
                <div key={r._id} className="border border-gray-300 rounded-lg p-6 shadow-sm">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-lg">{r.username}</h3>
                    <div className="flex">
                      {Array.from({ length: r.rating }, (_, i) => (
                        <Star key={i} className="w-5 h-5 fill-black text-black" />
                      ))}
                    </div>
                  </div>
                  <p className="text-gray-800">{r.review}</p>
                  <p className="text-gray-500 text-sm mt-2">
                    {new Date(r.date).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Side - Submit Review Form */}
        <div className="bg-black text-white p-8 rounded-xl shadow-lg">
          <h3 className="text-2xl font-semibold mb-6">Submit Your Review</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              value={formData.username}
              onChange={(e) => setFormData({ ...formData, username: e.target.value })}
              required
              className="w-full px-4 py-3 rounded-lg text-black border border-gray-300 focus:outline-none"
            />

            <input
              type="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
              className="w-full px-4 py-3 rounded-lg text-black border border-gray-300 focus:outline-none"
            />

            <select
              value={formData.rating}
              onChange={(e) => setFormData({ ...formData, rating: e.target.value })}
              required
              className="w-full px-4 py-3 rounded-lg text-black border border-gray-300 focus:outline-none"
            >
              <option value="">Select Rating</option>
              <option value="1">1 ★</option>
              <option value="2">2 ★★</option>
              <option value="3">3 ★★★</option>
              <option value="4">4 ★★★★</option>
              <option value="5">5 ★★★★★</option>
            </select>

            <textarea
              placeholder="Write your review..."
              value={formData.review}
              onChange={(e) => setFormData({ ...formData, review: e.target.value })}
              required
              className="w-full px-4 py-3 rounded-lg text-black border border-gray-300 focus:outline-none min-h-[100px]"
            ></textarea>

            <button
              type="submit"
              className="w-full bg-white text-black py-3 rounded-lg font-semibold hover:bg-gray-200 transition-all"
            >
              Submit Review
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
