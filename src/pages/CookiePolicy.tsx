import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import { Card, CardContent } from '@/components/ui/card';

const CookiePolicy = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      <Navbar />
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-6">Cookie Policy</h1>
          <p className="text-muted-foreground mb-8">Last updated: October 1, 2025</p>

          <Card className="mb-6">
            <CardContent className="p-6 space-y-6">
              <section>
                <h2 className="text-2xl font-bold mb-3">What Are Cookies?</h2>
                <p className="text-muted-foreground">
                  Cookies are small text files that are placed on your device when you visit a website.
                  They are widely used to make websites work more efficiently and provide information
                  to the owners of the site.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-3">How We Use Cookies</h2>
                <p className="text-muted-foreground mb-3">
                  Leafy Corner Shop uses cookies for various purposes:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li>To remember your preferences and settings</li>
                  <li>To keep you logged in to your account</li>
                  <li>To analyze how you use our website</li>
                  <li>To improve our website performance</li>
                  <li>To provide personalized content and advertisements</li>
                  <li>To remember items in your shopping cart</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-3">Types of Cookies We Use</h2>
                
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Essential Cookies</h3>
                    <p className="text-muted-foreground">
                      These cookies are necessary for the website to function and cannot be disabled.
                      They include authentication cookies, shopping cart cookies, and security cookies.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-2">Performance Cookies</h3>
                    <p className="text-muted-foreground">
                      These cookies collect information about how visitors use our website, such as
                      which pages are visited most often. This helps us improve our website.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-2">Functional Cookies</h3>
                    <p className="text-muted-foreground">
                      These cookies allow the website to remember choices you make and provide
                      enhanced, personalized features.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-2">Targeting/Advertising Cookies</h3>
                    <p className="text-muted-foreground">
                      These cookies are used to deliver advertisements that are relevant to you.
                      They also limit the number of times you see an advertisement.
                    </p>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-3">Third-Party Cookies</h2>
                <p className="text-muted-foreground mb-3">
                  We may use third-party services that place cookies on your device, including:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li>Google Analytics - for website analytics</li>
                  <li>Payment processors - for secure transactions</li>
                  <li>Social media platforms - for social sharing features</li>
                  <li>Advertising networks - for targeted advertising</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-3">Managing Cookies</h2>
                <p className="text-muted-foreground mb-3">
                  You can control and manage cookies in several ways:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li>Browser settings: Most browsers allow you to refuse or accept cookies</li>
                  <li>Delete cookies: You can delete cookies that have already been set</li>
                  <li>Opt-out tools: Use opt-out tools provided by advertising networks</li>
                  <li>Privacy settings: Adjust your privacy settings on social media platforms</li>
                </ul>
                <p className="text-muted-foreground mt-3">
                  Please note that disabling cookies may affect the functionality of our website.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-3">Browser-Specific Instructions</h2>
                <p className="text-muted-foreground mb-3">
                  To manage cookies in your browser:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li><strong>Chrome:</strong> Settings → Privacy and security → Cookies and other site data</li>
                  <li><strong>Firefox:</strong> Options → Privacy & Security → Cookies and Site Data</li>
                  <li><strong>Safari:</strong> Preferences → Privacy → Cookies and website data</li>
                  <li><strong>Edge:</strong> Settings → Cookies and site permissions → Cookies and site data</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-3">Updates to This Policy</h2>
                <p className="text-muted-foreground">
                  We may update this Cookie Policy from time to time. Any changes will be posted on
                  this page with an updated revision date.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-3">Contact Us</h2>
                <p className="text-muted-foreground">
                  If you have questions about our use of cookies, please contact us at:
                </p>
                <p className="text-muted-foreground mt-2">
                  Email: privacy@leafycorner.com<br />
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

export default CookiePolicy;
