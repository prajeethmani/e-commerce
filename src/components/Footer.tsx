import { Facebook, Instagram, Leaf, Linkedin, Mail, MapPin, Phone, Twitter } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Section */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Leaf className="h-6 w-6 text-green-400" />
              <h3 className="text-xl font-bold text-white">Leafy Corner</h3>
            </div>
            <p className="text-sm mb-4">
              Your trusted source for healthy, beautiful plants. We bring nature to your doorstep with care and expertise.
            </p>
            <div className="flex gap-3">
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2 bg-gray-800 rounded-lg hover:bg-green-600 transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2 bg-gray-800 rounded-lg hover:bg-green-600 transition-colors"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2 bg-gray-800 rounded-lg hover:bg-green-600 transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2 bg-gray-800 rounded-lg hover:bg-green-600 transition-colors"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/shop" className="text-sm hover:text-green-400 transition-colors">
                  Shop All Plants
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-sm hover:text-green-400 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/team" className="text-sm hover:text-green-400 transition-colors">
                  Our Team
                </Link>
              </li>
              <li>
                <Link to="/sustainability" className="text-sm hover:text-green-400 transition-colors">
                  Sustainability
                </Link>
              </li>
              <li>
                <Link to="/blog" className="text-sm hover:text-green-400 transition-colors">
                  Blog & Tips
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-sm hover:text-green-400 transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Categories</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/category/medicinal-plants" className="text-sm hover:text-green-400 transition-colors">
                  Medicinal Plants
                </Link>
              </li>
              <li>
                <Link to="/category/mini-indoor-plants" className="text-sm hover:text-green-400 transition-colors">
                  Mini Indoor Plants
                </Link>
              </li>
              <li>
                <Link to="/category/decorative-pots" className="text-sm hover:text-green-400 transition-colors">
                  Decorative Pots
                </Link>
              </li>
              <li>
                <Link to="/category/fertilizers-pesticides" className="text-sm hover:text-green-400 transition-colors">
                  Fertilizers & Pesticides
                </Link>
              </li>
              <li>
                <Link to="/category/positive-vibe-plants" className="text-sm hover:text-green-400 transition-colors">
                  Positive Vibe Plants
                </Link>
              </li>
              <li>
                <Link to="/category/natural-care-products" className="text-sm hover:text-green-400 transition-colors">
                  Natural Care Products
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Customer Service</h4>
            <ul className="space-y-2 mb-4">
              <li>
                <Link to="/faq" className="text-sm hover:text-green-400 transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/shipping-returns" className="text-sm hover:text-green-400 transition-colors">
                  Shipping & Returns
                </Link>
              </li>
              <li>
                <Link to="/my-orders" className="text-sm hover:text-green-400 transition-colors">
                  Track Order
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className="text-sm hover:text-green-400 transition-colors">
                  My Wishlist
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="text-sm hover:text-green-400 transition-colors">
                  My Account
                </Link>
              </li>
            </ul>

            {/* Contact Info */}
            <div className="space-y-2 text-sm">
              <div className="flex items-start gap-2">
                <Mail className="h-4 w-4 mt-0.5 text-green-400" />
                <a href="mailto:support@leafycorner.com" className="hover:text-green-400 transition-colors">
                  support@leafycorner.com
                </a>
              </div>
              <div className="flex items-start gap-2">
                <Phone className="h-4 w-4 mt-0.5 text-green-400" />
                <a href="tel:+15551234567" className="hover:text-green-400 transition-colors">
                  +1 (555) 123-4567
                </a>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 text-green-400" />
                <span>
                  123 Green Street<br />
                  Portland, OR 97201
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Newsletter Section */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-center md:text-left">
              <h4 className="text-lg font-semibold text-white mb-1">Subscribe to Our Newsletter</h4>
              <p className="text-sm">Get plant care tips and exclusive offers delivered to your inbox.</p>
            </div>
            <div className="flex gap-2 w-full md:w-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 md:w-64 px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 focus:border-green-500 focus:outline-none text-white placeholder-gray-500"
              />
              <button className="px-6 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors whitespace-nowrap">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
            <div className="text-center md:text-left">
              <p>&copy; {currentYear} Leafy Corner Shop. All rights reserved.</p>
            </div>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/privacy-policy" className="hover:text-green-400 transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms-conditions" className="hover:text-green-400 transition-colors">
                Terms & Conditions
              </Link>
              <Link to="/cookie-policy" className="hover:text-green-400 transition-colors">
                Cookie Policy
              </Link>
              <Link to="/sitemap" className="hover:text-green-400 transition-colors">
                Sitemap
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
