import { ArrowRight, Play, Star } from 'lucide-react';
import { Button } from './ui/button.jsx';
import { ImageCarousel } from './ImageCarousel';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom'; 



export default function Hero() {

  const navigate = useNavigate();
  return (
    <section id="home" className="pt-16 min-h-screen flex items-center bg-gradient-to-br from-background to-secondary/20">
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
                Transform Your Space Into Something 
                <motion.span 
                  className="text-primary"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.8 }}
                > Extraordinary</motion.span>
              </motion.h1>
              
              <motion.p 
                className="text-lg text-muted-foreground leading-relaxed max-w-lg"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                We believe great design goes beyond aesthetics—it shapes the way you live, work, and feel. Our team of passionate designers specializes in creating timeless interiors that blend functionality, comfort, and style.
              </motion.p>
            </div>

            <motion.div 
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <Button size="lg" className="px-8 py-6 text-lg group hover:scale-105 transition-transform" onClick={() => navigate('/design')}>
                Start Your Project
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              
              <Button variant="outline" size="lg" className="px-8 py-6 text-lg group hover:scale-105 transition-transform" onClick={() => navigate('/designs')}>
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
              <motion.div 
                className="text-center sm:text-left"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="text-3xl text-primary mb-1">500+</div>
                <div className="text-sm text-muted-foreground">Projects Completed</div>
              </motion.div>
              <motion.div 
                className="text-center sm:text-left"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="text-3xl text-primary mb-1">10+</div>
                <div className="text-sm text-muted-foreground">Years Experience</div>
              </motion.div>
              <motion.div 
                className="text-center sm:text-left"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="text-3xl text-primary mb-1">98%</div>
                <div className="text-sm text-muted-foreground">Client Satisfaction</div>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Right Content - Carousel */}
          <motion.div 
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <ImageCarousel />
            
           
            
              {/* <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="text-primary text-lg">🏆</span>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Best Interior Design</div>
                  <div className="text-primary">Award Winner 2024</div>
                </div>
              </div> */}
            </motion.div>
        </div>
      </div>
    </section>
  );
}