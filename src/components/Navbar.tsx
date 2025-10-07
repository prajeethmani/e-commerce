import { ShoppingCart, Menu, Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "@/contexts/CartContext";
import LoginDialog from "@/components/LoginDialog";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { cartCount } = useCart();

  return (
    <nav className="sticky top-0 z-50 bg-card/95 backdrop-blur-sm border-b border-border shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate("/")}>
            <Leaf className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold text-foreground">GreenLife</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <button onClick={() => navigate("/")} className="text-foreground hover:text-primary transition-colors">
              Home
            </button>
            <button onClick={() => navigate("/shop")} className="text-foreground hover:text-primary transition-colors">
              Shop
            </button>
            <a href="#care" className="text-foreground hover:text-primary transition-colors">
              Plant Care
            </a>
            <a href="#about" className="text-foreground hover:text-primary transition-colors">
              About
            </a>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="relative" onClick={() => navigate("/cart")}>
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-accent text-accent-foreground text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Button>
            <LoginDialog />
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden pb-4 animate-fade-in">
            <div className="flex flex-col gap-4">
              <button onClick={() => { navigate("/"); setIsMenuOpen(false); }} className="text-foreground hover:text-primary transition-colors text-left">
                Home
              </button>
              <button onClick={() => { navigate("/shop"); setIsMenuOpen(false); }} className="text-foreground hover:text-primary transition-colors text-left">
                Shop
              </button>
              <a href="#care" className="text-foreground hover:text-primary transition-colors">
                Plant Care
              </a>
              <a href="#about" className="text-foreground hover:text-primary transition-colors">
                About
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
