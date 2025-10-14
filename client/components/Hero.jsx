import { ArrowRight, Play } from "lucide-react";
import { Button } from "./ui/button.jsx";
import { ImageCarousel } from "./ImageCarousel";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import EstimateForm from "../components/EstimateForm.jsx";
import Review_Section from "../components/Review_Section.jsx";

export default function Hero() {
  const navigate = useNavigate();
  const [showEstimate, setShowEstimate] = useState(false);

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
                We believe great design goes beyond aesthetics—it shapes the
                way you live, work, and feel. Our team of passionate designers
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
                transition={{ duration: 0.4, ease: 'easeOut' }}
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

      {/* ================== REVIEWS SECTION ================== */}
      <section id="reviews" className="bg-white text-black py-16">
        <Review_Section />
      </section>
    </>
  );
}
