import { ArrowRight, Play } from "lucide-react";
import { Button } from "./ui/button.jsx";
import { ImageCarousel } from "./ImageCarousel";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import EstimateForm from "../components/EstimateForm.jsx"; // 👈 import your component

export default function Hero() {
  const navigate = useNavigate();
  const [showEstimate, setShowEstimate] = useState(false);

  // Show the form 30 seconds after visiting
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowEstimate(true);
    }, 30000); // 30 seconds
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      id="home"
      className="pt-16 min-h-screen flex items-center bg-gradient-to-br from-background to-secondary/20 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="space-y-6">
              <motion.div
                className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                ✨ Award-Winning Interior Design
              </motion.div>

              <motion.h1
                className="text-4xl lg:text-6xl leading-tight"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                Transform Your Space Into Something{" "}
                <motion.span
                  className="text-primary"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.8 }}
                >
                  Extraordinary
                </motion.span>
              </motion.h1>

              <motion.p
                className="text-lg text-muted-foreground leading-relaxed max-w-lg"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                We believe great design goes beyond aesthetics—it shapes the
                way you live, work, and feel. Our team of passionate designers
                specializes in creating timeless interiors that blend
                functionality, comfort, and style.
              </motion.p>
            </div>

            <motion.div
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <Button
                size="lg"
                className="px-8 py-6 text-lg group hover:scale-105 transition-transform"
                onClick={() => navigate("/design")}
              >
                Start Your Project
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>

              <Button
                variant="outline"
                size="lg"
                className="px-8 py-6 text-lg group hover:scale-105 transition-transform"
                onClick={() => navigate("/designs")}
              >
                <Play className="mr-2 w-5 h-5" />
                Watch Our Work
              </Button>
            </motion.div>

            {/* Stats */}
            <motion.div
              className="grid grid-cols-3 gap-8 pt-8 border-t border-border"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.0 }}
            >
              <div className="text-center sm:text-left">
                <div className="text-3xl text-primary mb-1">500+</div>
                <div className="text-sm text-muted-foreground">
                  Projects Completed
                </div>
              </div>
              <div className="text-center sm:text-left">
                <div className="text-3xl text-primary mb-1">10+</div>
                <div className="text-sm text-muted-foreground">
                  Years Experience
                </div>
              </div>
              <div className="text-center sm:text-left">
                <div className="text-3xl text-primary mb-1">98%</div>
                <div className="text-sm text-muted-foreground">
                  Client Satisfaction
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Content */}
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

      {/* Popup for Estimate Form */}
      <AnimatePresence>
        {showEstimate && (
          <motion.div
            className="fixed inset-0 bg-black/70 flex justify-center items-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="relative bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-[90%] max-w-3xl p-6 overflow-y-auto max-h-[90vh]"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              {/* ❌ Close Button */}
              <button
                className="absolute top-3 right-3 text-gray-500 hover:text-gray-200 text-xl"
                onClick={() => setShowEstimate(false)}
              >
                ✖
              </button>

              {/* The actual Estimate Form */}
              <EstimateForm />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
