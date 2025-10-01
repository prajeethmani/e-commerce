import Navbar from '@/components/Navbar';
import { Card, CardContent } from '@/components/ui/card';
import { Award, Heart, Leaf, Users } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      <Navbar />
      
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">About Leafy Corner Shop</h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            We're passionate about bringing nature into your home. Since 2020, we've been
            helping plant lovers discover, nurture, and grow their green spaces.
          </p>
        </div>

        {/* Our Story */}
        <div className="max-w-6xl mx-auto mb-16">
          <Card>
            <CardContent className="p-8">
              <h2 className="text-3xl font-bold mb-6">Our Story</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Leafy Corner Shop started in a small greenhouse with a simple mission: make
                  plant ownership accessible, enjoyable, and sustainable for everyone. What began
                  as a local nursery has grown into a thriving online community of plant enthusiasts.
                </p>
                <p>
                  We believe that every space deserves a touch of green. Whether you're a seasoned
                  gardener or just starting your plant journey, we're here to help you find the
                  perfect plants and provide the knowledge you need to help them thrive.
                </p>
                <p>
                  Our commitment goes beyond selling plants. We source ethically, practice sustainable
                  growing methods, and support local growers. Every plant that leaves our nursery
                  is healthy, happy, and ready to flourish in its new home.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Values */}
        <div className="max-w-6xl mx-auto mb-16">
          <h2 className="text-3xl font-bold mb-8 text-center">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="text-center">
              <CardContent className="p-6">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                  <Leaf className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="font-bold text-lg mb-2">Sustainability</h3>
                <p className="text-sm text-muted-foreground">
                  Eco-friendly practices in everything we do
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-full mb-4">
                  <Heart className="h-8 w-8 text-red-600" />
                </div>
                <h3 className="font-bold text-lg mb-2">Passion</h3>
                <p className="text-sm text-muted-foreground">
                  We love plants and it shows in our care
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                  <Users className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="font-bold text-lg mb-2">Community</h3>
                <p className="text-sm text-muted-foreground">
                  Building connections between plant lovers
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-yellow-100 rounded-full mb-4">
                  <Award className="h-8 w-8 text-yellow-600" />
                </div>
                <h3 className="font-bold text-lg mb-2">Quality</h3>
                <p className="text-sm text-muted-foreground">
                  Only the healthiest plants for your home
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Stats */}
        <div className="max-w-4xl mx-auto">
          <Card className="bg-gradient-to-r from-green-500 to-emerald-600 text-white">
            <CardContent className="p-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                <div>
                  <div className="text-4xl font-bold mb-2">5000+</div>
                  <div className="text-sm opacity-90">Happy Customers</div>
                </div>
                <div>
                  <div className="text-4xl font-bold mb-2">200+</div>
                  <div className="text-sm opacity-90">Plant Varieties</div>
                </div>
                <div>
                  <div className="text-4xl font-bold mb-2">5 Years</div>
                  <div className="text-sm opacity-90">In Business</div>
                </div>
                <div>
                  <div className="text-4xl font-bold mb-2">98%</div>
                  <div className="text-sm opacity-90">Satisfaction Rate</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default About;
