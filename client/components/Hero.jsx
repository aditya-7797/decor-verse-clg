import { ArrowRight, Play } from "lucide-react";
import { Button } from "./ui/button.jsx";
import { ImageCarousel } from "./ImageCarousel";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import EstimateForm from "../components/EstimateForm.jsx";
import Review_Section from "../components/Review_Section.jsx";
import { MessageCircle, Mail, Instagram } from "lucide-react";

import axios from "axios";

export default function Hero() {
  const navigate = useNavigate();
  const [showEstimate, setShowEstimate] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    rating: "",
    review: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/reviews", formData);
      setFormData({ username: "", email: "", rating: "", review: "" });
      alert("Review submitted successfully!");
    } catch (error) {
      console.error("Error submitting review:", error);
      alert("Error submitting review. Please try again.");
    }
  };

  // Show popup 30s after visiting
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowEstimate(true);
    }, 30000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {/* ================== HERO SECTION ================== */}
      <section
        id="home"
        className="pt-16 min-h-screen flex items-center bg-gradient-to-b from-white to-gray-100 text-black relative"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* ---------- LEFT CONTENT ---------- */}
            <motion.div
              className="space-y-8"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              {/* Tagline */}
              <motion.div
                className="inline-block px-4 py-2 bg-gray-900 text-white rounded-full text-sm"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                ✨ Award-Winning Interior Design
              </motion.div>

              {/* Heading */}
              <motion.h1
                className="text-4xl lg:text-6xl font-semibold leading-tight"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                Transform Your Space Into Something{" "}
                <motion.span
                  className="text-gray-900 underline decoration-gray-500"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.8 }}
                >
                  Extraordinary
                </motion.span>
              </motion.h1>

              {/* Paragraph */}
              <motion.p
                className="text-lg text-gray-700 leading-relaxed max-w-lg"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                We believe great design goes beyond aesthetics—it shapes the way
                you live, work, and feel. Our team of passionate designers
                creates timeless interiors that blend functionality, comfort,
                and style.
              </motion.p>

              {/* ---------- CTA BUTTONS ---------- */}
              <motion.div
                className="flex flex-col sm:flex-row gap-4"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
              >
                <Button
                  size="lg"
                  className="px-8 py-6 text-lg bg-black text-white rounded-xl hover:scale-105 transition-transform"
                  onClick={() => navigate("/design")}
                >
                  Start Your Project
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>

                <Button
                  variant="outline"
                  size="lg"
                  className="px-8 py-6 text-lg border border-black text-black hover:bg-black hover:text-white rounded-xl transition-transform"
                  onClick={() => navigate("/designs")}
                >
                  <Play className="mr-2 w-5 h-5" />
                  Watch Our Work
                </Button>
              </motion.div>

              {/* ---------- STATS ---------- */}
              <motion.div
                className="grid grid-cols-3 gap-8 pt-8 border-t border-gray-300"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.0 }}
              >
                <div className="text-center sm:text-left">
                  <div className="text-3xl font-bold text-black mb-1">500+</div>
                  <div className="text-sm text-gray-600">
                    Projects Completed
                  </div>
                </div>
                <div className="text-center sm:text-left">
                  <div className="text-3xl font-bold text-black mb-1">10+</div>
                  <div className="text-sm text-gray-600">Years Experience</div>
                </div>
                <div className="text-center sm:text-left">
                  <div className="text-3xl font-bold text-black mb-1">98%</div>
                  <div className="text-sm text-gray-600">
                    Client Satisfaction
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* ---------- RIGHT CONTENT ---------- */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <ImageCarousel />
            </motion.div>
          </div>
        </div>

        {/* ---------- POPUP (Estimate Form) ---------- */}
        <AnimatePresence>
          {showEstimate && (
            <motion.div
              className="fixed inset-0 bg-black/70 flex justify-center items-center z-50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                className="relative bg-white rounded-2xl shadow-2xl w-[90%] max-w-3xl p-6 overflow-y-auto max-h-[90vh]"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              >
                {/* Close Button */}
                <button
                  className="absolute top-3 right-3 text-gray-500 hover:text-black text-xl"
                  onClick={() => setShowEstimate(false)}
                >
                  ✖
                </button>

                {/* Form */}
                <EstimateForm />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      <section id="reviews" className="bg-white text-black py-20">
        <div className="max-w-7xl mx-auto px-7">
          <h2 className="text-4xl font-extrabold text-center mb-16 tracking-wide border-b-4 border-black inline-block pb-2">
            Our Happy Customers
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* ================= LEFT SIDE (REVIEWS) ================= */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* 1️⃣ Snehal */}
              <div className="bg-white p-6 rounded-2xl border border-gray-300 shadow-md hover:shadow-xl transition-all duration-300">
                <h3 className="font-semibold text-lg mb-1">SNEHAL</h3>
                <p className="text-sm text-gray-500 mb-3">
                  1 review • 04 Nov 2024
                </p>
                <p className="text-gray-800 leading-relaxed mb-4">
                  I am completely impressed with their professionalism and
                  customer service. Definitely value for money. Efficiency and
                  punctuality are hallmarks of their service. I highly recommend
                  this to all.
                </p>
                <p className="font-semibold text-black">★★★★★</p>
              </div>

              {/* 2️⃣ Pranoti Jadhav */}
              <div className="bg-white p-6 rounded-2xl border border-gray-300 shadow-md hover:shadow-xl transition-all duration-300">
                <h3 className="font-semibold text-lg mb-1">PRANOTI JADHAV</h3>
                <p className="text-sm text-gray-500 mb-3">
                  1 review • 08 Nov 2024
                </p>
                <p className="text-gray-800 leading-relaxed mb-4">
                  They provide good service, also work completed within time
                  with quality & rate is also affordable. I am so happy with
                  their work performance.
                </p>
                <p className="font-semibold text-black">★★★★★</p>
              </div>

              {/* 3️⃣ Gowthami Reddy */}
              <div className="bg-white p-6 rounded-2xl border border-gray-300 shadow-md hover:shadow-xl transition-all duration-300">
                <h3 className="font-semibold text-lg mb-1">GOWTHAMI REDDY</h3>
                <p className="text-sm text-gray-500 mb-3">
                  3 reviews • 15 Nov 2024
                </p>
                <p className="text-gray-800 leading-relaxed mb-4">
                  All types of interior solutions at one point, which I gotta
                  say — very best!
                </p>
                <p className="font-semibold text-black">★★★★★</p>
              </div>

              {/* 4️⃣ Kiran Bansode */}
              <div className="bg-white p-6 rounded-2xl border border-gray-300 shadow-md hover:shadow-xl transition-all duration-300">
                <h3 className="font-semibold text-lg mb-1">KIRAN BANSODE</h3>
                <p className="text-sm text-gray-500 mb-3">
                  1 review • 04 Nov 2024
                </p>
                <p className="text-gray-800 leading-relaxed mb-4">
                  Product very nice, good quality, build quality is excellent at
                  a low price.
                </p>
                <p className="font-semibold text-black">★★★★★</p>
              </div>
            </div>

            {/* ================= RIGHT SIDE (FORM) ================= */}
            <div className="bg-black text-white p-10 rounded-2xl shadow-xl transition-all duration-300">
              <h3 className="text-3xl font-semibold mb-6 text-center border-b border-white pb-3">
                Submit Your Review
              </h3>

              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  value={formData.username}
                  onChange={(e) =>
                    setFormData({ ...formData, username: e.target.value })
                  }
                  required
                  className="w-full px-4 py-3 rounded-lg text-black border border-gray-400 focus:outline-none focus:ring-2 focus:ring-white"
                />

                <input
                  type="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  required
                  className="w-full px-4 py-3 rounded-lg text-black border border-gray-400 focus:outline-none focus:ring-2 focus:ring-white"
                />

                <select
                  value={formData.rating}
                  onChange={(e) =>
                    setFormData({ ...formData, rating: e.target.value })
                  }
                  required
                  className="w-full px-4 py-3 rounded-lg text-black border border-gray-400 focus:outline-none focus:ring-2 focus:ring-white"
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
                  onChange={(e) =>
                    setFormData({ ...formData, review: e.target.value })
                  }
                  required
                  className="w-full px-4 py-3 rounded-lg text-black border border-gray-400 focus:outline-none focus:ring-2 focus:ring-white min-h-[100px]"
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
          <div className="text-center mt-6">
            <button
              onClick={() => (window.location.href = "/reviews")}
              className="px-6 py-3 border-2 border-black text-black rounded-lg font-semibold hover:bg-black hover:text-white transition-all duration-300"
            >
              View All Reviews
            </button>
          </div>
        </div>
      </section>
      {/* 💬 Floating Action Buttons */}
      <div className="fixed bottom-6 right-6 flex flex-col items-center gap-4 z-50">
      
      {/* 💬 Chat Button */}
      <button
        onClick={() => (window.location.href = "/chat")}
        className="bg-black hover:bg-gray-800 text-white p-4 rounded-full shadow-xl transition-all duration-300 flex items-center justify-center"
        title="Chat with us"
      >
        <MessageCircle className="w-5 h-5" />
      </button>

      {/* ✉️ Mail Button */}
      <button
        onClick={() => (window.location.href = 'mailto:info@yourcompany.com')}
        className="bg-black hover:bg-gray-800 text-white p-4 rounded-full shadow-xl transition-all duration-300 flex items-center justify-center"
        title="Send us an Email"
      >
        <Mail className="w-5 h-5" />
      </button>

      {/* 📷 Instagram Button */}
      <button
        onClick={() => window.open('https://www.instagram.com/shivamhomeinteriors', '_blank')}
        className="bg-gradient-to-tr from-[#f58529] via-[#dd2a7b] to-[#8134af] hover:scale-110 text-white p-4 rounded-full shadow-xl transition-all duration-300 flex items-center justify-center"
        title="Follow us on Instagram"
      >
        <Instagram className="w-5 h-5" />
      </button>
    </div>
    </>
  );
}
