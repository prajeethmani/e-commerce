import Navbar from '@/components/Navbar';
import { Card, CardContent } from '@/components/ui/card';
import { Package, RotateCcw, Shield, Truck } from 'lucide-react';

const ShippingReturns = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      <Navbar />
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-6 text-center">Shipping & Returns</h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            <Card>
              <CardContent className="p-6">
                <Truck className="h-12 w-12 text-green-600 mb-4" />
                <h3 className="text-xl font-bold mb-2">Shipping Options</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Standard (5-7 days): Free on orders over $50</li>
                  <li>• Express (2-3 days): $15.99</li>
                  <li>• Overnight: $29.99</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <RotateCcw className="h-12 w-12 text-blue-600 mb-4" />
                <h3 className="text-xl font-bold mb-2">30-Day Returns</h3>
                <p className="text-muted-foreground">
                  Not satisfied? Return your plant within 30 days for a full refund or replacement.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <Package className="h-12 w-12 text-purple-600 mb-4" />
                <h3 className="text-xl font-bold mb-2">Safe Packaging</h3>
                <p className="text-muted-foreground">
                  Plants are carefully packaged with protective materials to ensure safe delivery.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <Shield className="h-12 w-12 text-orange-600 mb-4" />
                <h3 className="text-xl font-bold mb-2">Guarantee</h3>
                <p className="text-muted-foreground">
                  We guarantee all plants arrive healthy. Contact us within 48 hours if there's an issue.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShippingReturns;
