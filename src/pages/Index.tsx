import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CategoryCard from "@/components/CategoryCard";
import ProductCard from "@/components/ProductCard";
import { Leaf, Flower, Droplets, Package } from "lucide-react";
import { Button } from "@/components/ui/button";

// Import product images
import succulentImg from "@/assets/product-succulent.jpg";
import monsteraImg from "@/assets/product-monstera.jpg";
import snakePlantImg from "@/assets/product-snake-plant.jpg";
import potsImg from "@/assets/product-pots.jpg";
import careImg from "@/assets/product-care.jpg";
import bambooImg from "@/assets/product-bamboo.jpg";

const Index = () => {
  const categories = [
    {
      title: "Indoor Plants",
      description: "Beautiful plants for your indoor spaces",
      icon: Leaf,
      color: "bg-primary",
    },
    {
      title: "Decorative Pots",
      description: "Modern and stylish plant containers",
      icon: Package,
      color: "bg-accent",
    },
    {
      title: "Plant Care",
      description: "Natural products for healthy plants",
      icon: Droplets,
      color: "bg-secondary",
    },
    {
      title: "Positive Energy",
      description: "Plants that bring good vibes",
      icon: Flower,
      color: "bg-primary",
    },
  ];

  const products = [
    {
      name: "Elegant Succulent",
      price: 24.99,
      image: succulentImg,
      category: "Mini Plant",
    },
    {
      name: "Monstera Deliciosa",
      price: 49.99,
      image: monsteraImg,
      category: "Indoor Plant",
    },
    {
      name: "Snake Plant",
      price: 34.99,
      image: snakePlantImg,
      category: "Air Purifier",
    },
    {
      name: "Modern Plant Pots",
      price: 19.99,
      image: potsImg,
      category: "Accessories",
    },
    {
      name: "Plant Care Set",
      price: 29.99,
      image: careImg,
      category: "Care Products",
    },
    {
      name: "Lucky Bamboo",
      price: 27.99,
      image: bambooImg,
      category: "Positive Energy",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />

      {/* Categories Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Shop by Category
            </h2>
            <p className="text-muted-foreground text-lg">
              Find exactly what you need for your green space
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category, index) => (
              <div
                key={category.title}
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CategoryCard {...category} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section id="plants" className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Featured Products
            </h2>
            <p className="text-muted-foreground text-lg">
              Our most popular plants and accessories
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <div
                key={product.name}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <ProductCard {...product} />
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button variant="hero" size="lg">
              View All Products
            </Button>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 animate-fade-in-up">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Leaf className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Premium Quality</h3>
              <p className="text-muted-foreground">
                All our plants are carefully selected and nurtured
              </p>
            </div>

            <div className="text-center p-6 animate-fade-in-up" style={{ animationDelay: "100ms" }}>
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Package className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Fast Delivery</h3>
              <p className="text-muted-foreground">
                Quick and secure shipping to your doorstep
              </p>
            </div>

            <div className="text-center p-6 animate-fade-in-up" style={{ animationDelay: "200ms" }}>
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Droplets className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Expert Care Tips</h3>
              <p className="text-muted-foreground">
                Detailed care instructions with every purchase
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Leaf className="h-6 w-6 text-primary" />
                <span className="text-xl font-bold">GreenLife</span>
              </div>
              <p className="text-muted-foreground text-sm">
                Bringing nature into your home, one plant at a time.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Shop</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#plants" className="hover:text-primary transition-colors">Plants</a></li>
                <li><a href="#pots" className="hover:text-primary transition-colors">Pots</a></li>
                <li><a href="#care" className="hover:text-primary transition-colors">Care Products</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">FAQ</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Shipping</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Returns</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Email: hello@greenlife.com</li>
                <li>Phone: (555) 123-4567</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>© 2025 GreenLife. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
