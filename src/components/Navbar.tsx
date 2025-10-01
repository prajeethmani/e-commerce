import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/contexts/AuthContext";
import { useCart } from "@/contexts/CartContext";
import { useWishlist } from "@/contexts/WishlistContext";
import { ChevronDown, Heart, LayoutDashboard, Leaf, LogOut, Menu, ShoppingCart, User } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { cartCount } = useCart();
  const { wishlist } = useWishlist();
  const { user, isAuthenticated, isAdmin, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="sticky top-0 z-50 bg-card/95 backdrop-blur-sm border-b border-border shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate("/")}>
            <Leaf className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold text-foreground">Leafy Corner</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6">
            <Link to="/" className="text-foreground hover:text-primary transition-colors font-medium">
              Home
            </Link>
            <Link to="/shop" className="text-foreground hover:text-primary transition-colors font-medium">
              Shop
            </Link>
            
            {/* Categories Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 text-foreground hover:text-primary transition-colors font-medium">
                Categories <ChevronDown className="h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onClick={() => navigate("/category/medicinal-plants")}>
                  Medicinal Plants
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate("/category/mini-indoor-plants")}>
                  Mini Indoor Plants
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate("/category/decorative-pots")}>
                  Decorative Pots
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate("/category/fertilizers-pesticides")}>
                  Fertilizers & Pesticides
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate("/category/positive-vibe-plants")}>
                  Positive Vibe Plants
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate("/category/natural-care-products")}>
                  Natural Care Products
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Link to="/blog" className="text-foreground hover:text-primary transition-colors font-medium">
              Blog
            </Link>

            {/* About Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 text-foreground hover:text-primary transition-colors font-medium">
                About <ChevronDown className="h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onClick={() => navigate("/about")}>
                  About Us
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate("/team")}>
                  Our Team
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate("/sustainability")}>
                  Sustainability
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Support Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 text-foreground hover:text-primary transition-colors font-medium">
                Support <ChevronDown className="h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onClick={() => navigate("/contact")}>
                  Contact Us
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate("/faq")}>
                  FAQ
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate("/shipping-returns")}>
                  Shipping & Returns
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            {/* Wishlist */}
            {isAuthenticated && (
              <Button variant="ghost" size="icon" className="relative" onClick={() => navigate("/wishlist")}>
                <Heart className="h-5 w-5" />
                {wishlist.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {wishlist.length}
                  </span>
                )}
              </Button>
            )}

            {/* Cart */}
            <Button variant="ghost" size="icon" className="relative" onClick={() => navigate("/cart")}>
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Button>

            {/* User Menu */}
            {isAuthenticated ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <User className="h-5 w-5" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <div className="px-2 py-2">
                    <p className="text-sm font-medium">{user?.name}</p>
                    <p className="text-xs text-muted-foreground">{user?.email}</p>
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => navigate("/dashboard")}>
                    <LayoutDashboard className="h-4 w-4 mr-2" />
                    Dashboard
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => navigate("/my-orders")}>
                    <ShoppingCart className="h-4 w-4 mr-2" />
                    My Orders
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => navigate("/wishlist")}>
                    <Heart className="h-4 w-4 mr-2" />
                    Wishlist
                  </DropdownMenuItem>
                  {isAdmin && (
                    <>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={() => navigate("/admin")}>
                        <LayoutDashboard className="h-4 w-4 mr-2" />
                        Admin Panel
                      </DropdownMenuItem>
                    </>
                  )}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout}>
                    <LogOut className="h-4 w-4 mr-2" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button onClick={() => navigate("/login")} size="sm">
                Login
              </Button>
            )}

            {/* Mobile Menu Toggle */}
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden pb-4 animate-fade-in border-t border-border mt-2 pt-4">
            <div className="flex flex-col gap-3">
              <Link to="/" onClick={() => setIsMenuOpen(false)} className="text-foreground hover:text-primary transition-colors font-medium py-2">
                Home
              </Link>
              <Link to="/shop" onClick={() => setIsMenuOpen(false)} className="text-foreground hover:text-primary transition-colors font-medium py-2">
                Shop
              </Link>
              
              {/* Categories Mobile */}
              <div className="pl-4 space-y-2">
                <p className="text-sm font-semibold text-muted-foreground">Categories</p>
                <Link to="/category/medicinal-plants" onClick={() => setIsMenuOpen(false)} className="block text-sm text-foreground hover:text-primary py-1">
                  Medicinal Plants
                </Link>
                <Link to="/category/mini-indoor-plants" onClick={() => setIsMenuOpen(false)} className="block text-sm text-foreground hover:text-primary py-1">
                  Mini Indoor Plants
                </Link>
                <Link to="/category/decorative-pots" onClick={() => setIsMenuOpen(false)} className="block text-sm text-foreground hover:text-primary py-1">
                  Decorative Pots
                </Link>
              </div>

              <Link to="/blog" onClick={() => setIsMenuOpen(false)} className="text-foreground hover:text-primary transition-colors font-medium py-2">
                Blog
              </Link>
              
              {/* About Mobile */}
              <div className="pl-4 space-y-2">
                <p className="text-sm font-semibold text-muted-foreground">About</p>
                <Link to="/about" onClick={() => setIsMenuOpen(false)} className="block text-sm text-foreground hover:text-primary py-1">
                  About Us
                </Link>
                <Link to="/team" onClick={() => setIsMenuOpen(false)} className="block text-sm text-foreground hover:text-primary py-1">
                  Our Team
                </Link>
                <Link to="/sustainability" onClick={() => setIsMenuOpen(false)} className="block text-sm text-foreground hover:text-primary py-1">
                  Sustainability
                </Link>
              </div>

              {/* Support Mobile */}
              <div className="pl-4 space-y-2">
                <p className="text-sm font-semibold text-muted-foreground">Support</p>
                <Link to="/contact" onClick={() => setIsMenuOpen(false)} className="block text-sm text-foreground hover:text-primary py-1">
                  Contact Us
                </Link>
                <Link to="/faq" onClick={() => setIsMenuOpen(false)} className="block text-sm text-foreground hover:text-primary py-1">
                  FAQ
                </Link>
                <Link to="/shipping-returns" onClick={() => setIsMenuOpen(false)} className="block text-sm text-foreground hover:text-primary py-1">
                  Shipping & Returns
                </Link>
              </div>

              {isAuthenticated && (
                <>
                  <div className="border-t border-border my-2"></div>
                  <Link to="/dashboard" onClick={() => setIsMenuOpen(false)} className="text-foreground hover:text-primary transition-colors font-medium py-2">
                    Dashboard
                  </Link>
                  <Link to="/my-orders" onClick={() => setIsMenuOpen(false)} className="text-foreground hover:text-primary transition-colors font-medium py-2">
                    My Orders
                  </Link>
                  <Link to="/wishlist" onClick={() => setIsMenuOpen(false)} className="text-foreground hover:text-primary transition-colors font-medium py-2">
                    Wishlist
                  </Link>
                  {isAdmin && (
                    <Link to="/admin" onClick={() => setIsMenuOpen(false)} className="text-foreground hover:text-primary transition-colors font-medium py-2">
                      Admin Panel
                    </Link>
                  )}
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
