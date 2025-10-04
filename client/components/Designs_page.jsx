import React, { useState, useEffect } from 'react';
import { Button } from './ui/button.jsx';
import { Input } from './ui/input.jsx';
import { Textarea } from './ui/textarea.jsx';
import { Label } from './ui/label.jsx';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card.jsx';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';
import {
  Menu,
  X,
  User,
  LogOut,
  LogIn,
  Settings,
  ArrowRight,
  Home,
  Palette,
  Lightbulb,
  ImagePlus,
  PlusCircle,
} from 'lucide-react';

export default function DesignSubmissionPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [authModal, setAuthModal] = useState(null);
  const [user, setUser] = useState(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [newCategoryName, setNewCategoryName] = useState('');
  const [isAddingCategory, setIsAddingCategory] = useState(false);
  const [designData, setDesignData] = useState({
    username: '',
    email: '',
    designname: '',
    description: '',
    img1: '',
  });
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    if (token && userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const response = await fetch('/api/design/categories');
      if (!response.ok) {
        throw new Error('Failed to fetch categories');
      }
      const data = await response.json();
      setCategories(data);
    } catch (error) {
      console.error('Error fetching categories:', error);
      toast.error('Failed to load categories.');
    }
  };

  const handleAddCategory = async () => {
    try {
      const response = await fetch('/api/design/categories', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name: newCategoryName }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to add category');
      }

      const newCategory = await response.json();
      setCategories([...categories, newCategory]);
      setNewCategoryName('');
      setIsAddingCategory(false);
      setSelectedCategory(newCategory._id); // Select the new category
      toast.success('Category added successfully!');
    } catch (error) {
      console.error('Error adding category:', error);
      toast.error(error.message || 'Failed to add category.');
    }
  };

  const handleSubmitDesign = async (e) => {
    e.preventDefault();
    if (!selectedCategory) {
      toast.error('Please select a category.');
      return;
    }

    try {
      const response = await fetch('/api/design/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ...designData, category: selectedCategory }),
      });

      if (!response.ok) {
        throw new Error('Failed to submit design');
      }

      toast.success('Design submitted successfully!');
      setDesignData({
        username: '',
        email: '',
        designname: '',
        description: '',
        img1: '',
      });
      setSelectedCategory('');
      navigate('/'); // Redirect to home page or a confirmation page
    } catch (error) {
      console.error('Error submitting design:', error);
      toast.error('Failed to submit design.');
    }
  };

  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/' },
    { name: 'Our Services', href: '/services' },
    { name: 'Contact', href: '/contact' },
    { name: 'Calculate Estimate', href: '/' },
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

  return (
    <div>
      <nav
        className={`fixed top-0 left-0 right-0 backdrop-blur-sm border-b border-border z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white/98 shadow-lg' : 'bg-white/95'
        }`}
      >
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
                  onClick={(e) => {
                    if (item.href.startsWith('#')) {
                      handleSmoothScroll(e, item.href);
                    }
                  }}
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
                    onClick={(e) => {
                      if (item.href.startsWith('#')) {
                        handleSmoothScroll(e, item.href);
                      }
                    }}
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
          <Signup onToggleMode={toggleAuthMode} onClose={closeAuthModal} setUser={setUser} />
        )}
        {authModal === 'login' && (
          <Login
            onToggleMode={toggleAuthMode}
            onClose={closeAuthModal}
            onForgotPassword={handleForgotPassword}
            setUser={setUser}
          />
        )}
        {authModal === 'profile' && <Profile onClose={closeAuthModal} />}
      </nav>

      <section id="submit-design" className="py-20 bg-secondary/20 mt-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-semibold text-primary mb-2">Submit Your Design</h2>
            <p className="text-muted-foreground">
              Share your creative interior designs with our community.
            </p>
          </motion.div>

          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle>Design Submission Form</CardTitle>
              <CardDescription>Fill out the form below to submit your design.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmitDesign} className="space-y-6">
                <div>
                  <Label htmlFor="username">Username</Label>
                  <Input
                    id="username"
                    type="text"
                    value={designData.username}
                    onChange={(e) => setDesignData({ ...designData, username: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={designData.email}
                    onChange={(e) => setDesignData({ ...designData, email: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="designname">Design Name</Label>
                  <Input
                    id="designname"
                    type="text"
                    value={designData.designname}
                    onChange={(e) => setDesignData({ ...designData, designname: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    rows="4"
                    value={designData.description}
                    onChange={(e) => setDesignData({ ...designData, description: e.target.value })}
                  />
                </div>

                <div>
                  <Label htmlFor="category">Category</Label>
                  <div className="flex items-center space-x-3">
                    <select
                      id="category"
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="flex-1 px-4 py-2 border rounded-md focus:ring-primary focus:border-primary"
                      required
                    >
                      <option value="">Select a category</option>
                      {categories.map((category) => (
                        <option key={category._id} value={category._id}>
                          {category.name}
                        </option>
                      ))}
                    </select>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setIsAddingCategory(true)}
                      disabled={isAddingCategory}
                    >
                      <PlusCircle className="mr-2 h-4 w-4" />
                      Add Category
                    </Button>
                  </div>
                </div>

                {isAddingCategory && (
                  <div className="space-y-2">
                    <Label htmlFor="new-category">New Category Name</Label>
                    <div className="flex space-x-2">
                      <Input
                        type="text"
                        id="new-category"
                        value={newCategoryName}
                        onChange={(e) => setNewCategoryName(e.target.value)}
                        placeholder="Enter category name"
                      />
                      <Button type="button" size="sm" onClick={handleAddCategory}>
                        Add
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => setIsAddingCategory(false)}
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                )}

                <div>
                  <Label htmlFor="img1">Image</Label>
                  <Input
                    id="img1"
                    type="text"
                    value={designData.img1}
                    onChange={(e) => setDesignData({ ...designData, img1: e.target.value })}
                    required
                    placeholder="Image URL"
                  />
                </div>

                <Button type="submit" className="w-full">
                  Submit Design
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}