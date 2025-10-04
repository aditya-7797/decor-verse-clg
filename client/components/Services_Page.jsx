import { useState, useEffect } from 'react';
import { Menu, X, User, LogOut, LogIn, Settings, ArrowRight, Home, Palette, Lightbulb } from 'lucide-react';
import { Button } from './ui/button.jsx';
import { Signup, Login, Profile, ForgotPassword } from './index.js';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card.jsx';
import { motion } from 'framer-motion';

export default function ServicesPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [authModal, setAuthModal] = useState(null); // 'signup', 'login', 'profile', 'forgot-password', or null
  const [user, setUser] = useState(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [hoveredService, setHoveredService] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Check for existing auth state on component mount
  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    if (token && userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about' },
    { name: 'Our Services', href: '#services' },
    { name: 'Contact', href: '#contact' },
    { name: 'Calculate Estimate', href: '#estimate' },
  ];

  const handleSmoothScroll = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const handleAuthModal = (modalType) => {
    setAuthModal(modalType);
    setIsMenuOpen(false);
  };

  const closeAuthModal = () => {
    setAuthModal(null);
  };

  const toggleAuthMode = () => {
    setAuthModal(authModal === 'login' ? 'signup' : 'login');
  };

  const handleForgotPassword = () => {
    setAuthModal('forgot-password');
  };

  const handleBackToLogin = () => {
    setAuthModal('login');
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setIsDropdownOpen(false);
  };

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
    <div>
      <nav className={`fixed top-0 left-0 right-0 backdrop-blur-sm border-b border-border z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/98 shadow-lg' : 'bg-white/95'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex-shrink-0">
              <h1 className="text-2xl text-primary">SHIVAM</h1>
              <p className="text-xs text-muted-foreground -mt-1">Home Interiors</p>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleSmoothScroll(e, item.href)}
                  className="text-foreground hover:text-primary transition-colors duration-200 relative group cursor-pointer"
                >
                  {item.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-200 group-hover:w-full"></span>
                </a>
              ))}
              
              {/* Auth/Profile Section */}
              <div className="flex items-center space-x-2 ml-4">
                {user ? (
                  <div className="relative">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                      className="flex items-center space-x-2"
                    >
                      <User className="h-4 w-4" />
                      <span className="hidden lg:inline">{user.name || 'Profile'}</span>
                    </Button>
                    {isDropdownOpen && (
                      <div className="absolute right-0 mt-2 bg-white text-black rounded shadow-lg">
                        <button
                          onClick={handleLogout}
                          className="block px-4 py-2 hover:bg-gray-200 w-full text-left"
                        >
                          <LogOut className="inline-block h-4 w-4 mr-2" />
                          Logout
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleAuthModal('login')}
                      className="flex items-center space-x-2"
                    >
                      <LogIn className="h-4 w-4" />
                      <span className="hidden lg:inline">Login</span>
                    </Button>
                    <Button
                      variant="default"
                      size="sm"
                      onClick={() => handleAuthModal('signup')}
                      className="flex items-center space-x-2"
                    >
                      <User className="h-4 w-4" />
                      <span className="hidden lg:inline">Sign Up</span>
                    </Button>
                  </>
                )}
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </Button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden">
              <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t border-border">
                {navItems.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={(e) => handleSmoothScroll(e, item.href)}
                    className="block px-3 py-2 text-foreground hover:text-primary hover:bg-accent/50 rounded-md transition-colors duration-200 cursor-pointer"
                  >
                    {item.name}
                  </a>
                ))}
                
                {/* Mobile Auth/Profile Section */}
                <div className="pt-2 border-t border-border mt-2">
                  {user ? (
                    <button
                      onClick={handleLogout}
                      className="flex items-center space-x-2 w-full px-3 py-2 text-foreground hover:text-primary hover:bg-accent/50 rounded-md transition-colors duration-200"
                    >
                      <LogOut className="h-4 w-4" />
                      <span>Logout</span>
                    </button>
                  ) : (
                    <>
                      <button
                        onClick={() => handleAuthModal('login')}
                        className="flex items-center space-x-2 w-full px-3 py-2 text-foreground hover:text-primary hover:bg-accent/50 rounded-md transition-colors duration-200"
                      >
                        <LogIn className="h-4 w-4" />
                        <span>Login</span>
                      </button>
                      <button
                        onClick={() => handleAuthModal('signup')}
                        className="flex items-center space-x-2 w-full px-3 py-2 text-primary hover:bg-primary/10 rounded-md transition-colors duration-200"
                      >
                        <User className="h-4 w-4" />
                        <span>Sign Up</span>
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Auth Modals */}
        {authModal === 'signup' && (
          <Signup onToggleMode={toggleAuthMode} onClose={closeAuthModal}  setUser={setUser}  />
        )}
        {authModal === 'login' && (
          <Login 
            onToggleMode={toggleAuthMode} 
            onClose={closeAuthModal} 
            onForgotPassword={handleForgotPassword}
            setUser={setUser}   // 👈 add this too

          />
        )}
        {authModal === 'profile' && (
          <Profile onClose={closeAuthModal} />
        )}
        {authModal === 'forgot-password' && (
          <ForgotPassword 
            onClose={closeAuthModal} 
            onBackToLogin={handleBackToLogin}
          />
        )}
      </nav>

      <section id="services" className="py-20 bg-secondary/20 mt-16">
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
    </div>
  );
}