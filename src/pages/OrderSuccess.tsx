import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { CheckCircle, Package } from "lucide-react";

const OrderSuccess = () => {
  const navigate = useNavigate();
  const orderNumber = Math.floor(Math.random() * 1000000);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto text-center animate-fade-in">
          <CheckCircle className="h-24 w-24 text-primary mx-auto mb-6" />
          
          <h1 className="text-4xl font-bold mb-4">Order Confirmed!</h1>
          
          <p className="text-lg text-muted-foreground mb-8">
            Thank you for your purchase. Your order has been successfully placed.
          </p>

          <div className="bg-card border border-border rounded-lg p-8 mb-8">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Package className="h-5 w-5 text-primary" />
              <span className="text-sm text-muted-foreground">Order Number</span>
            </div>
            <p className="text-3xl font-bold text-primary">#{orderNumber}</p>
          </div>

          <div className="bg-muted/30 rounded-lg p-6 mb-8">
            <h3 className="font-semibold mb-2">What's Next?</h3>
            <p className="text-sm text-muted-foreground">
              We'll send you a confirmation email with your order details and tracking
              information once your order ships.
            </p>
          </div>

          <div className="flex gap-4 justify-center">
            <Button size="lg" onClick={() => navigate("/shop")}>
              Continue Shopping
            </Button>
            <Button variant="outline" size="lg" onClick={() => navigate("/")}>
              Back to Home
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;
