import { useState } from 'react';
import { Home, Palette, Lightbulb, Settings, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card.jsx';
import { Button } from './ui/button.jsx';
import { motion } from 'framer-motion';

export default function Services() {
  const [hoveredService, setHoveredService] = useState(null);

  const services = [
    {
      icon: Home,
      title: "Complete Home Design",
      description: "Full-service interior design from concept to completion, transforming your entire living space.",
      features: ["Space Planning", "Furniture Selection", "Color Coordination", "Final Styling"]
    },
    {
      icon: Palette,
      title: "Room Makeovers",
      description: "Transform individual rooms with our expert design touch and creative vision.",
      features: ["Living Rooms", "Bedrooms", "Kitchens", "Home Offices"]
    },
    {
      icon: Lightbulb,
      title: "Design Consultation",
      description: "Professional design advice and guidance to help you make the right choices for your space.",
      features: ["Style Assessment", "Layout Planning", "Material Selection", "Budget Planning"]
    },
    {
      icon: Settings,
      title: "Custom Solutions",
      description: "Tailored design solutions that perfectly match your lifestyle and preferences.",
      features: ["Built-in Storage", "Custom Furniture", "Lighting Design", "Smart Home Integration"]
    }
  ];

  return (
    <section id="services" className="py-20 bg-secondary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl mb-4">Our Services</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From complete home transformations to individual room makeovers, we offer comprehensive interior design services tailored to your needs.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card
                className={`cursor-pointer transition-all duration-300 hover:shadow-lg ${
                  hoveredService === index ? 'scale-105 border-primary' : ''
                }`}
                onMouseEnter={() => setHoveredService(index)}
                onMouseLeave={() => setHoveredService(null)}
              >
                <CardHeader className="text-center">
                  <div className={`mx-auto mb-4 p-3 rounded-full transition-colors duration-300 ${
                    hoveredService === index ? 'bg-primary text-primary-foreground' : 'bg-secondary'
                  }`}>
                    <IconComponent className="w-8 h-8" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                  <CardDescription className="text-center">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 mb-4">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm text-muted-foreground">
                        <ArrowRight className="w-3 h-3 mr-2 text-primary" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
              </motion.div>
            );
          })}
        </div>

        <motion.div 
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <Button size="lg" className="px-8 hover:scale-105 transition-transform">
            Get Free Consultation
          </Button>
        </motion.div>
      </div>
    </section>
  );
}