import { useState, useEffect } from 'react';
import { Menu, X, LogOut, Home, Plus, List } from 'lucide-react';
import { Button } from './ui/button.jsx';
import { useNavigate } from 'react-router-dom';

export default function AdminNavigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const adminData = localStorage.getItem('admin');
    if (adminData) {
      setIsAdminLoggedIn(true);
    } else {
      setIsAdminLoggedIn(false);
    }
  }, []);

  const navItems = [
    { name: 'Home Page', href: '/admin/dashboard', icon: Home },
    { name: 'Add Product', href: '/admin/submit_design', icon: Plus },
    { name: 'View Requirements', href: '/admin/requirements', icon: List },
    { name: 'Design in 3D and EM', href: '/admin/3d-design', icon: List },
  ];

  const handleNavigation = (href) => {
    navigate(href);
    setIsMenuOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('admin_token');
    localStorage.removeItem('admin');
    setIsAdminLoggedIn(false);
    navigate('/admin/login');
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

            {/* Auth Section */}
            <div className="flex items-center space-x-2 ml-4">
              {isAdminLoggedIn ? (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleLogout}
                  className="flex items-center space-x-2"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Logout</span>
                </Button>
              ) : (
                <>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => navigate('/admin/login')}
                    className="flex items-center space-x-2"
                  >
                    <span>Login</span>
                  </Button>
                  <Button
                    variant="default"
                    size="sm"
                    onClick={() => navigate('/admin/signup')}
                    className="flex items-center space-x-2"
                  >
                    <span>Sign Up</span>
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

              {/* Mobile Auth Section */}
              <div className="pt-2 border-t border-border mt-2">
                {isAdminLoggedIn ? (
                  <Button
                    onClick={handleLogout}
                    className="flex items-center space-x-2 w-full px-3 py-2 text-foreground hover:text-primary hover:bg-accent/50 rounded-md transition-colors duration-200"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Logout</span>
                  </Button>
                ) : (
                  <>
                    <Button
                      onClick={() => navigate('/admin/login')}
                      className="flex items-center space-x-2 w-full px-3 py-2 text-foreground hover:text-primary hover:bg-accent/50 rounded-md transition-colors duration-200"
                    >
                      <span>Login</span>
                    </Button>
                    <Button
                      onClick={() => navigate('/admin/signup')}
                      className="flex items-center space-x-2 w-full px-3 py-2 text-primary hover:bg-primary/10 rounded-md transition-colors duration-200"
                    >
                      <span>Sign Up</span>
                    </Button>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
