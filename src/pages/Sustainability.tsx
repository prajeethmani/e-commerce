import Navbar from '@/components/Navbar';
import { Card, CardContent } from '@/components/ui/card';
import { Heart, Leaf, Recycle, Sun } from 'lucide-react';

const Sustainability = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      <Navbar />
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-6 text-center">Our Commitment to Sustainability</h1>
          <p className="text-xl text-muted-foreground text-center mb-16">
            Growing green, thinking green, living green
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            <Card>
              <CardContent className="p-6">
                <Leaf className="h-12 w-12 text-green-600 mb-4" />
                <h3 className="text-xl font-bold mb-2">Organic Growing</h3>
                <p className="text-muted-foreground">
                  All our plants are grown using organic methods without harmful pesticides or chemicals.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <Recycle className="h-12 w-12 text-blue-600 mb-4" />
                <h3 className="text-xl font-bold mb-2">Eco-Friendly Packaging</h3>
                <p className="text-muted-foreground">
                  We use 100% recyclable and biodegradable materials for all our packaging needs.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <Sun className="h-12 w-12 text-yellow-600 mb-4" />
                <h3 className="text-xl font-bold mb-2">Renewable Energy</h3>
                <p className="text-muted-foreground">
                  Our greenhouses are powered by solar energy, reducing our carbon footprint.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <Heart className="h-12 w-12 text-red-600 mb-4" />
                <h3 className="text-xl font-bold mb-2">Community Support</h3>
                <p className="text-muted-foreground">
                  We support local communities and donate 1% of profits to environmental causes.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sustainability;
