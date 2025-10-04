// NewPage.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PenTool, Sliders, Image, Settings } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card.jsx';
import { motion } from 'framer-motion';
import Navigation from './Navigation.jsx';

export default function NewPage() {
  const navigate = useNavigate();
  const [hoveredCard, setHoveredCard] = useState(null);

  const pages = [
    {
      icon: PenTool,
      title: "Design Prompt",
      description: "Create and customize new design prompts for your home.",
      route: "/design_prompt",
    },
    {
      icon: Sliders,
      title: "Preferences",
      description: "Set your design preferences, style choices, and themes.",
      route: "/preferences",
    },
    {
      icon: Image,
      title: "Gallery",
      description: "Browse through completed designs and inspiration ideas.",
      route: "/gallery",
    },
    {
      icon: Settings,
      title: "Settings",
      description: "Manage your profile, app preferences, and saved designs.",
      route: "/settings",
    },
  ];

  return (
    <>
      <Navigation />
      <section className="py-20 bg-secondary/20 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl mb-4">Explore More</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Choose a section to continue customizing and exploring your design journey.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {pages.map((page, index) => {
              const Icon = page.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card
                    onClick={() => navigate(page.route)}
                    className={`cursor-pointer transition-all duration-300 hover:shadow-lg ${
                      hoveredCard === index ? 'scale-105 border-primary' : ''
                    }`}
                    onMouseEnter={() => setHoveredCard(index)}
                    onMouseLeave={() => setHoveredCard(null)}
                  >
                    <CardHeader className="text-center">
                      <div
                        className={`mx-auto mb-4 p-3 rounded-full transition-colors duration-300 ${
                          hoveredCard === index
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-secondary'
                        }`}
                      >
                        <Icon className="w-8 h-8" />
                      </div>
                      <CardTitle className="text-xl">{page.title}</CardTitle>
                      <CardDescription className="text-center">
                        {page.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent />
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
