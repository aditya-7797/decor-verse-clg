import { Phone, Mail, MapPin, Clock, Facebook, Instagram, Twitter, Linkedin } from 'lucide-react';
import { Button } from './ui/button.jsx';
import { Input } from './ui/input.jsx';

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div>
              <h3 className="text-2xl mb-2">SHIVAM</h3>
              <p className="text-sm opacity-80">Home Interiors</p>
            </div>
            <p className="text-sm opacity-90 leading-relaxed">
              We believe great design goes beyond aesthetics—it shapes the way you live, work, and feel. Creating timeless interiors that blend functionality, comfort, and style.
            </p>
            <div className="flex space-x-4">
              <Button variant="ghost" size="sm" className="p-2 hover:bg-white/10">
                <Facebook className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" className="p-2 hover:bg-white/10">
                <Instagram className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" className="p-2 hover:bg-white/10">
                <Twitter className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" className="p-2 hover:bg-white/10">
                <Linkedin className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#home" className="opacity-80 hover:opacity-100 transition-opacity">Home</a></li>
              <li><a href="#about" className="opacity-80 hover:opacity-100 transition-opacity">About Us</a></li>
              <li><a href="#services" className="opacity-80 hover:opacity-100 transition-opacity">Our Services</a></li>
              <li><a href="#portfolio" className="opacity-80 hover:opacity-100 transition-opacity">Portfolio</a></li>
              <li><a href="#contact" className="opacity-80 hover:opacity-100 transition-opacity">Contact</a></li>
              <li><a href="#estimate" className="opacity-80 hover:opacity-100 transition-opacity">Calculate Estimate</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg">Contact Info</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 opacity-80" />
                <span className="opacity-90">+91 98765 43210</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 opacity-80" />
                <span className="opacity-90">info@shivaminteriors.com</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 opacity-80 mt-0.5" />
                <span className="opacity-90">123 Design Street, Interior City, IN 110001</span>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="w-4 h-4 opacity-80" />
                <span className="opacity-90">Mon - Sat: 9AM - 7PM</span>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h4 className="text-lg">Stay Updated</h4>
            <p className="text-sm opacity-90">Subscribe to our newsletter for design tips and latest projects.</p>
            <div className="space-y-2">
              <Input 
                type="email" 
                placeholder="Your email address"
                className="bg-white/10 border-white/20 text-white placeholder:text-white/60"
              />
              <Button variant="secondary" size="sm" className="w-full">
                Subscribe
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/20 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-sm opacity-80">
            © 2024 SHIVAM Home Interiors. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm">
            <a href="#privacy" className="opacity-80 hover:opacity-100 transition-opacity">Privacy Policy</a>
            <a href="#terms" className="opacity-80 hover:opacity-100 transition-opacity">Terms of Service</a>
            <a href="#cookies" className="opacity-80 hover:opacity-100 transition-opacity">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}