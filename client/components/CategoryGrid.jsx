import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import AdminNavigation from './Admin_Navigation';
import Navigation from './Navigation';

const categories = [
  {
    name: 'Living Room',
    image: 'https://images.unsplash.com/photo-1618220179428-22790b461013',
    description: 'Modern living room designs'
  },
  {
    name: 'Bedroom',
    image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0',
    description: 'Cozy bedroom interiors'
  },
  {
    name: 'Kitchen',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c',
    description: 'Stylish and functional kitchen layouts'
  },
  {
    name: 'Bathroom',
    image: 'https://images.unsplash.com/photo-1598300059973-1dff7b10c3e5',
    description: 'Modern and clean bathroom designs'
  },
  {
    name: 'Office',
    image: 'https://images.unsplash.com/photo-1603791440384-56cd371ee9a7',
    description: 'Ergonomic and productive office spaces'
  },
  {
    name: 'Outdoor',
    image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6',
    description: 'Beautiful outdoor and garden setups'
  },
  {
    name: 'Kids Room',
    image: 'https://images.unsplash.com/photo-1600585154340-1b2a2f6de5f0',
    description: 'Fun and colorful kids room designs'
  },
  {
    name: 'Dining Room',
    image: 'https://images.unsplash.com/photo-1598300059973-8b2eaf12b5a9',
    description: 'Elegant dining room setups'
  }
];


export default function CategoryGrid() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold mb-4">Design Categories</h1>
          <p className="text-muted-foreground">
            Explore designs across different categories
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group cursor-pointer"
              onClick={() => navigate(`/designs/${category.name}`)}
            >
              <div className="relative overflow-hidden rounded-lg shadow-lg bg-card">
                <div className="h-64 overflow-hidden">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                </div>
                <div className="absolute inset-0 bg-black/40 transition-opacity group-hover:opacity-0"/>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="text-2xl font-bold mb-2">{category.name}</h3>
                  <p className="text-sm opacity-90">{category.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
}