import { useState, useEffect } from 'react';
import { Menu, X, User, LogOut, LogIn, Home, Plus, List } from 'lucide-react';
import { Button } from './ui/button.jsx';
import { Signup, Login, Profile, ForgotPassword } from './index.js';
import { useNavigate } from 'react-router-dom';

export default function AdminNavigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [authModal, setAuthModal] = useState(null);
  const [user, setUser] = useState(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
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

  const navItems = [
    { name: 'Home Page', href: '/admin', icon: Home },
    { name: 'Add Product', href: '/admin/add-product', icon: Plus },
    { name: 'View Requirements', href: '/admin/requirements', icon: List },
    { name: 'Design in 3D and EM', href: '/admin/3d-design', icon: List }, // Changed to Cube
  ];

  const handleNavigation = (href) => {
    navigate(href);
    setIsMenuOpen(false);
  };

  const handleAuthModal = (modalType) => {
    // setAuthModal(modalType); // No longer using authModal for direct routing
    setIsMenuOpen(false);
    if (modalType === 'login') {
      navigate('/admin/login');
    } else if (modalType === 'signup') {
      navigate('/admin/signup');
    }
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
    <nav className={`fixed top-0 left-0 right-0 backdrop-blur-sm border-b border-border z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/98 shadow-lg' : 'bg-white/95'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="text-2xl text-primary">SHIVAM</h1>
            <p className="text-xs text-muted-foreground -mt-1">Admin Interiors</p>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Button
                key={item.name}
                variant="ghost"
                onClick={() => handleNavigation(item.href)}
                className="flex items-center space-x-2"
              >
                <item.icon className="h-4 w-4" />
                <span>{item.name}</span>
              </Button>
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
                    onClick={() => handleAuthModal('login')} // Call handleAuthModal
                    className="flex items-center space-x-2"
                  >
                    <LogIn className="h-4 w-4" />
                    <span className="hidden lg:inline">Login</span>
                  </Button>
                  <Button
                    variant="default"
                    size="sm"
                    onClick={() => handleAuthModal('signup')} // Call handleAuthModal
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
                <Button
                  key={item.name}
                  variant="ghost"
                  onClick={() => handleNavigation(item.href)}
                  className="flex items-center space-x-2 w-full justify-start"
                >
                  <item.icon className="h-4 w-4" />
                  <span>{item.name}</span>
                </Button>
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
                      onClick={() => handleAuthModal('login')} // Call handleAuthModal
                      className="flex items-center space-x-2 w-full px-3 py-2 text-foreground hover:text-primary hover:bg-accent/50 rounded-md transition-colors duration-200"
                    >
                      <LogIn className="h-4 w-4" />
                      <span>Login</span>
                    </button>
                    <button
                      onClick={() => handleAuthModal('signup')} // Call handleAuthModal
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
      {/*  No longer rendering modals directly, routes will handle */}
      {/*{authModal === 'signup' && (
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
      {authModal === 'forgot-password' && (
        <ForgotPassword
          onClose={closeAuthModal}
          onBackToLogin={handleBackToLogin}
        />
      )}*/}
    </nav>
  );
}