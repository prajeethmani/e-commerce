import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import { Card, CardContent } from '@/components/ui/card';
import { FileText, Home, Phone, ShoppingBag, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

const Sitemap = () => {
  const sections = [
    {
      title: 'Main Pages',
      icon: Home,
      links: [
        { name: 'Home', path: '/' },
        { name: 'Shop', path: '/shop' },
        { name: 'About Us', path: '/about' },
        { name: 'Our Team', path: '/team' },
        { name: 'Sustainability', path: '/sustainability' },
        { name: 'Contact', path: '/contact' },
      ]
    },
    {
      title: 'Product Categories',
      icon: ShoppingBag,
      links: [
        { name: 'Medicinal Plants', path: '/category/medicinal-plants' },
        { name: 'Mini Indoor Plants', path: '/category/mini-indoor-plants' },
        { name: 'Decorative Pots', path: '/category/decorative-pots' },
        { name: 'Fertilizers & Pesticides', path: '/category/fertilizers-pesticides' },
        { name: 'Positive Vibe Plants', path: '/category/positive-vibe-plants' },
        { name: 'Natural Care Products', path: '/category/natural-care-products' },
      ]
    },
    {
      title: 'Account & Orders',
      icon: Users,
      links: [
        { name: 'Login', path: '/login' },
        { name: 'Register', path: '/register' },
        { name: 'My Dashboard', path: '/dashboard' },
        { name: 'My Orders', path: '/my-orders' },
        { name: 'Wishlist', path: '/wishlist' },
        { name: 'Shopping Cart', path: '/cart' },
        { name: 'Checkout', path: '/checkout' },
      ]
    },
    {
      title: 'Information & Support',
      icon: FileText,
      links: [
        { name: 'Blog', path: '/blog' },
        { name: 'FAQ', path: '/faq' },
        { name: 'Shipping & Returns', path: '/shipping-returns' },
        { name: 'Privacy Policy', path: '/privacy-policy' },
        { name: 'Terms & Conditions', path: '/terms-conditions' },
        { name: 'Cookie Policy', path: '/cookie-policy' },
      ]
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      <Navbar />
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">Sitemap</h1>
            <p className="text-xl text-muted-foreground">
              Find your way around Leafy Corner Shop
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {sections.map((section) => {
              const Icon = section.icon;
              return (
                <Card key={section.title} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 bg-green-100 rounded-lg">
                        <Icon className="h-6 w-6 text-green-600" />
                      </div>
                      <h2 className="text-2xl font-bold">{section.title}</h2>
                    </div>
                    <ul className="space-y-2">
                      {section.links.map((link) => (
                        <li key={link.path}>
                          <Link
                            to={link.path}
                            className="text-muted-foreground hover:text-green-600 transition-colors flex items-center gap-2"
                          >
                            <span className="text-green-600">→</span>
                            {link.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="mt-12">
            <Card className="bg-gradient-to-r from-green-500 to-emerald-600 text-white">
              <CardContent className="p-8 text-center">
                <h2 className="text-2xl font-bold mb-4">Need Help Finding Something?</h2>
                <p className="mb-6 opacity-90">
                  Can't find what you're looking for? Our customer support team is here to help!
                </p>
                <Link to="/contact">
                  <button className="bg-white text-green-600 px-8 py-3 rounded-lg font-medium hover:bg-green-50 transition-colors inline-flex items-center gap-2">
                    <Phone className="h-5 w-5" />
                    Contact Support
                  </button>
                </Link>
              </CardContent>
            </Card>
          </div>

          <div className="mt-8 text-center text-sm text-muted-foreground">
            <p>Last updated: October 1, 2025</p>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Sitemap;
