import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import { Card, CardContent } from '@/components/ui/card';

const TermsConditions = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      <Navbar />
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-6">Terms & Conditions</h1>
          <p className="text-muted-foreground mb-8">Last updated: October 1, 2025</p>

          <Card className="mb-6">
            <CardContent className="p-6 space-y-6">
              <section>
                <h2 className="text-2xl font-bold mb-3">1. Acceptance of Terms</h2>
                <p className="text-muted-foreground">
                  By accessing and using Leafy Corner Shop, you accept and agree to be bound by the terms
                  and provisions of this agreement. If you do not agree to these terms, please do not use
                  our service.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-3">2. Use of Service</h2>
                <p className="text-muted-foreground mb-3">
                  You agree to use our service only for lawful purposes and in accordance with these Terms.
                  You agree not to:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li>Use the service in any way that violates any applicable law or regulation</li>
                  <li>Engage in any conduct that restricts or inhibits anyone's use of the service</li>
                  <li>Impersonate or attempt to impersonate the company or another user</li>
                  <li>Use any automated means to access the service</li>
                  <li>Attempt to gain unauthorized access to any portion of the service</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-3">3. Account Responsibilities</h2>
                <p className="text-muted-foreground">
                  When you create an account with us, you must provide accurate, complete, and current
                  information. You are responsible for safeguarding your password and for all activities
                  that occur under your account.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-3">4. Product Information</h2>
                <p className="text-muted-foreground">
                  We strive to provide accurate product descriptions and images. However, we do not warrant
                  that product descriptions, images, or other content are accurate, complete, reliable,
                  current, or error-free. Plants are living organisms and may vary in appearance.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-3">5. Pricing and Payment</h2>
                <p className="text-muted-foreground mb-3">
                  All prices are in USD and are subject to change without notice. We reserve the right to:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li>Refuse any order placed with us</li>
                  <li>Limit quantities on any order</li>
                  <li>Correct any errors in pricing or product information</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-3">6. Shipping and Delivery</h2>
                <p className="text-muted-foreground">
                  We ship to addresses within the United States and Canada. Delivery times are estimates
                  and not guaranteed. Risk of loss passes to you upon delivery to the carrier. See our
                  Shipping & Returns page for more details.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-3">7. Returns and Refunds</h2>
                <p className="text-muted-foreground">
                  We offer a 30-day satisfaction guarantee on all plants. If you're not satisfied,
                  contact us within 48 hours of delivery for plants that arrive damaged or unhealthy.
                  See our Shipping & Returns page for complete details.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-3">8. Plant Care</h2>
                <p className="text-muted-foreground">
                  While we provide care instructions, we are not responsible for plants that die or
                  become unhealthy due to improper care after delivery. Please follow the care
                  instructions provided with your plants.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-3">9. Intellectual Property</h2>
                <p className="text-muted-foreground">
                  The service and its original content, features, and functionality are owned by Leafy
                  Corner Shop and are protected by international copyright, trademark, and other
                  intellectual property laws.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-3">10. Limitation of Liability</h2>
                <p className="text-muted-foreground">
                  Leafy Corner Shop shall not be liable for any indirect, incidental, special,
                  consequential, or punitive damages resulting from your use of or inability to use
                  the service.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-3">11. Changes to Terms</h2>
                <p className="text-muted-foreground">
                  We reserve the right to modify these terms at any time. We will notify users of any
                  material changes by posting the new terms on this page with an updated revision date.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-3">12. Contact Information</h2>
                <p className="text-muted-foreground">
                  For questions about these Terms & Conditions, please contact us at:
                </p>
                <p className="text-muted-foreground mt-2">
                  Email: legal@leafycorner.com<br />
                  Phone: +1 (555) 123-4567<br />
                  Address: 123 Green Street, Portland, OR 97201
                </p>
              </section>
            </CardContent>
          </Card>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default TermsConditions;
