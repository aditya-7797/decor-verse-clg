import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Maximize2, Send } from 'lucide-react';
import AdminNavigation from './Admin_Navigation';
import { Button } from './ui/button';

export default function CategoryDesigns() {
  const { category } = useParams();
  const [designs, setDesigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [fullscreenImage, setFullscreenImage] = useState(null);

  useEffect(() => {
    const fetchDesigns = async () => {
      try {
        const response = await fetch(`http://localhost:5000/api/designs/category/${category}`);
        const data = await response.json();
        setDesigns(data);
      } catch (error) {
        console.error('Error fetching designs:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDesigns();
  }, [category]);

  const handleSendToDesigner = (designId) => {
    // Implement send to designer functionality
    console.log('Sending design to designer:', designId);
  };

  return (
    <div className="min-h-screen bg-background">
      <AdminNavigation />
      
      <main className="container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold mb-4">{category} Designs</h1>
          <p className="text-muted-foreground">
            Explore our collection of {category.toLowerCase()} designs
          </p>
        </motion.div>

        {loading ? (
          <div className="text-center">Loading designs...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {designs.map((design, index) => (
              <motion.div
                key={design._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-lg shadow-lg overflow-hidden"
              >
                <div className="relative h-64">
                  <img
                    src={design.imageUrl}
                    alt={design.designname}
                    className="w-full h-full object-cover"
                  />
                  <button
                    onClick={() => setFullscreenImage(design.imageUrl)}
                    className="absolute top-4 right-4 p-2 bg-black/50 rounded-full text-white hover:bg-black/70 transition-colors"
                  >
                    <Maximize2 size={20} />
                  </button>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{design.designname}</h3>
                  <p className="text-sm text-muted-foreground mb-2">By {design.username}</p>
                  <p className="text-sm mb-4">{design.description}</p>
                  <Button
                    onClick={() => handleSendToDesigner(design._id)}
                    variant="outline"
                    className="w-full flex items-center justify-center gap-2"
                  >
                    <Send size={16} />
                    Send to Designer
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Fullscreen Image Modal */}
        <AnimatePresence>
          {fullscreenImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
              onClick={() => setFullscreenImage(null)}
            >
              <img
                src={fullscreenImage}
                alt="Fullscreen view"
                className="max-w-full max-h-full object-contain"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}