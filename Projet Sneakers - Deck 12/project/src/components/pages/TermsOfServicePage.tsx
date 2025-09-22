import React from 'react';
import { Scale, FileText, AlertTriangle, Shield, CreditCard, Truck } from 'lucide-react';

const TermsOfServicePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-purple-900">
      {/* Header */}
      <section className="relative py-20 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 left-20 text-9xl font-black text-purple-600 transform -rotate-12">TERMS</div>
          <div className="absolute bottom-20 right-20 text-6xl font-black text-yellow-400 transform rotate-12">LEGAL</div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-black mb-6 uppercase tracking-wider">
              Terms of
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400"> Service</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto font-medium">
              Legal terms and conditions for using Deck 12 services and purchasing our products.
            </p>
            <p className="text-sm text-gray-400 mt-4">
              Last updated: January 2024 | Effective Immediately
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Quick Overview */}
        <div className="bg-white rounded-none shadow-2xl p-8 border-2 border-purple-600 mb-8">
          <h2 className="text-2xl font-black text-gray-900 mb-6 uppercase tracking-wide">
            Key Terms Summary
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start">
              <Scale className="h-6 w-6 text-purple-600 mr-3 mt-1" />
              <div>
                <h3 className="font-black text-gray-900 uppercase tracking-wide">Fair Use</h3>
                <p className="text-gray-600 text-sm">Use our services responsibly and legally</p>
              </div>
            </div>
            <div className="flex items-start">
              <CreditCard className="h-6 w-6 text-purple-600 mr-3 mt-1" />
              <div>
                <h3 className="font-black text-gray-900 uppercase tracking-wide">Secure Payments</h3>
                <p className="text-gray-600 text-sm">All transactions processed securely</p>
              </div>
            </div>
            <div className="flex items-start">
              <Truck className="h-6 w-6 text-purple-600 mr-3 mt-1" />
              <div>
                <h3 className="font-black text-gray-900 uppercase tracking-wide">Shipping Terms</h3>
                <p className="text-gray-600 text-sm">Clear delivery and return policies</p>
              </div>
            </div>
            <div className="flex items-start">
              <Shield className="h-6 w-6 text-purple-600 mr-3 mt-1" />
              <div>
                <h3 className="font-black text-gray-900 uppercase tracking-wide">Your Protection</h3>
                <p className="text-gray-600 text-sm">Consumer rights and guarantees</p>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Sections */}
        <div className="space-y-8">
          {/* Acceptance of Terms */}
          <div className="bg-white rounded-none shadow-2xl p-8 border-2 border-purple-600">
            <h2 className="text-2xl font-black text-gray-900 mb-6 uppercase tracking-wide">
              1. Acceptance of Terms
            </h2>
            
            <div className="space-y-4 text-gray-600">
              <p>
                By accessing and using the Deck 12 website and services, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
              </p>
              <p>
                These Terms of Service constitute a legally binding agreement between you and Deck 12 ("Company," "we," "us," or "our") regarding your use of our website, products, and services.
              </p>
              <p>
                We reserve the right to update these terms at any time. Changes will be effective immediately upon posting. Your continued use of our services after changes are posted constitutes acceptance of the updated terms.
              </p>
            </div>
          </div>

          {/* Account Terms */}
          <div className="bg-white rounded-none shadow-2xl p-8 border-2 border-purple-600">
            <h2 className="text-2xl font-black text-gray-900 mb-6 uppercase tracking-wide">
              2. Account Registration
            </h2>
            
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-black text-gray-900 mb-3 uppercase tracking-wide">
                  Account Requirements
                </h3>
                <ul className="list-disc list-inside text-gray-600 space-y-2">
                  <li>You must be at least 13 years old to create an account</li>
                  <li>Provide accurate, current, and complete information</li>
                  <li>Maintain the security of your account credentials</li>
                  <li>Accept responsibility for all activities under your account</li>
                  <li>Notify us immediately of any unauthorized use</li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-black text-gray-900 mb-3 uppercase tracking-wide">
                  Account Termination
                </h3>
                <p className="text-gray-600">
                  We reserve the right to suspend or terminate accounts that violate these terms, engage in fraudulent activity, or pose a risk to our services or other users.
                </p>
              </div>
            </div>
          </div>

          {/* Product and Pricing */}
          <div className="bg-white rounded-none shadow-2xl p-8 border-2 border-purple-600">
            <h2 className="text-2xl font-black text-gray-900 mb-6 uppercase tracking-wide">
              3. Products and Pricing
            </h2>
            
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-black text-gray-900 mb-3 uppercase tracking-wide">
                  Product Information
                </h3>
                <ul className="list-disc list-inside text-gray-600 space-y-2">
                  <li>All products are authentic and sourced from authorized retailers</li>
                  <li>Product descriptions and images are for illustration purposes</li>
                  <li>Colors may vary slightly due to monitor settings</li>
                  <li>We reserve the right to limit quantities and discontinue products</li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-black text-gray-900 mb-3 uppercase tracking-wide">
                  Pricing and Availability
                </h3>
                <ul className="list-disc list-inside text-gray-600 space-y-2">
                  <li>Prices are subject to change without notice</li>
                  <li>All prices are in USD and include applicable taxes</li>
                  <li>Product availability is not guaranteed until payment is processed</li>
                  <li>We reserve the right to correct pricing errors</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Orders and Payment */}
          <div className="bg-white rounded-none shadow-2xl p-8 border-2 border-purple-600">
            <h2 className="text-2xl font-black text-gray-900 mb-6 uppercase tracking-wide">
              4. Orders and Payment
            </h2>
            
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-black text-gray-900 mb-3 uppercase tracking-wide">
                  Order Process
                </h3>
                <ul className="list-disc list-inside text-gray-600 space-y-2">
                  <li>Orders are subject to acceptance and availability</li>
                  <li>We may cancel orders for any reason before shipment</li>
                  <li>Order confirmation does not guarantee product availability</li>
                  <li>You will receive email confirmation for all orders</li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-black text-gray-900 mb-3 uppercase tracking-wide">
                  Payment Terms
                </h3>
                <ul className="list-disc list-inside text-gray-600 space-y-2">
                  <li>Payment is required at time of order</li>
                  <li>We accept major credit cards and PayPal</li>
                  <li>All payments are processed securely through Stripe</li>
                  <li>You authorize us to charge your payment method</li>
                  <li>Fraudulent transactions will be reported to authorities</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Shipping and Returns */}
          <div className="bg-white rounded-none shadow-2xl p-8 border-2 border-purple-600">
            <h2 className="text-2xl font-black text-gray-900 mb-6 uppercase tracking-wide">
              5. Shipping and Returns
            </h2>
            
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-black text-gray-900 mb-3 uppercase tracking-wide">
                  Shipping Policy
                </h3>
                <ul className="list-disc list-inside text-gray-600 space-y-2">
                  <li>Free shipping on orders over $75 (US only)</li>
                  <li>Standard shipping: 3-5 business days</li>
                  <li>Express shipping: 1-2 business days</li>
                  <li>International shipping available to select countries</li>
                  <li>Risk of loss passes to buyer upon delivery</li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-black text-gray-900 mb-3 uppercase tracking-wide">
                  Return Policy
                </h3>
                <ul className="list-disc list-inside text-gray-600 space-y-2">
                  <li>30-day return window from delivery date</li>
                  <li>Items must be unworn and in original condition</li>
                  <li>Original packaging and tags required</li>
                  <li>Customer responsible for return shipping costs</li>
                  <li>Refunds processed within 5-7 business days</li>
                  <li>Custom or personalized items cannot be returned</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Intellectual Property */}
          <div className="bg-white rounded-none shadow-2xl p-8 border-2 border-purple-600">
            <h2 className="text-2xl font-black text-gray-900 mb-6 uppercase tracking-wide">
              6. Intellectual Property
            </h2>
            
            <div className="space-y-4 text-gray-600">
              <p>
                All content on this website, including but not limited to text, graphics, logos, images, and software, is the property of Deck 12 or its content suppliers and is protected by copyright and other intellectual property laws.
              </p>
              <p>
                You may not reproduce, distribute, modify, or create derivative works of our content without express written permission. The Deck 12 name and logo are trademarks of our company.
              </p>
              <p>
                Product names and brands are trademarks of their respective owners. We are an authorized retailer but not affiliated with all brand manufacturers.
              </p>
            </div>
          </div>

          {/* Prohibited Uses */}
          <div className="bg-white rounded-none shadow-2xl p-8 border-2 border-purple-600">
            <h2 className="text-2xl font-black text-gray-900 mb-6 uppercase tracking-wide">
              7. Prohibited Uses
            </h2>
            
            <div className="space-y-4">
              <p className="text-gray-600">You may not use our services for any unlawful purpose or to solicit others to perform unlawful acts. Prohibited activities include:</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <ul className="list-disc list-inside text-gray-600 space-y-2">
                  <li>Fraudulent or deceptive practices</li>
                  <li>Violating intellectual property rights</li>
                  <li>Transmitting malicious code or viruses</li>
                  <li>Attempting to gain unauthorized access</li>
                  <li>Harassing or threatening other users</li>
                </ul>
                <ul className="list-disc list-inside text-gray-600 space-y-2">
                  <li>Spamming or unsolicited communications</li>
                  <li>Impersonating others or providing false information</li>
                  <li>Interfering with website functionality</li>
                  <li>Collecting user information without consent</li>
                  <li>Reselling products for commercial purposes</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Disclaimers and Limitations */}
          <div className="bg-white rounded-none shadow-2xl p-8 border-2 border-purple-600">
            <h2 className="text-2xl font-black text-gray-900 mb-6 uppercase tracking-wide">
              8. Disclaimers and Limitations
            </h2>
            
            <div className="space-y-4 text-gray-600">
              <div>
                <h3 className="text-lg font-black text-gray-900 mb-3 uppercase tracking-wide">
                  Service Disclaimer
                </h3>
                <p>
                  Our services are provided "as is" without warranties of any kind. We do not guarantee that our website will be uninterrupted, error-free, or free of viruses or other harmful components.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-black text-gray-900 mb-3 uppercase tracking-wide">
                  Limitation of Liability
                </h3>
                <p>
                  In no event shall Deck 12 be liable for any indirect, incidental, special, or consequential damages arising from your use of our services. Our total liability shall not exceed the amount paid for the specific product or service.
                </p>
              </div>
            </div>
          </div>

          {/* Governing Law */}
          <div className="bg-white rounded-none shadow-2xl p-8 border-2 border-purple-600">
            <h2 className="text-2xl font-black text-gray-900 mb-6 uppercase tracking-wide">
              9. Governing Law and Disputes
            </h2>
            
            <div className="space-y-4 text-gray-600">
              <p>
                These terms shall be governed by and construed in accordance with the laws of the State of California, United States, without regard to conflict of law principles.
              </p>
              <p>
                Any disputes arising from these terms or your use of our services shall be resolved through binding arbitration in accordance with the rules of the American Arbitration Association.
              </p>
              <p>
                For EU customers, you retain the right to bring proceedings in your local courts and are protected by mandatory consumer protection laws in your country of residence.
              </p>
            </div>
          </div>

          {/* Contact Information */}
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-8 rounded-none shadow-2xl border-2 border-yellow-400">
            <h2 className="text-2xl font-black mb-6 uppercase tracking-wide">
              Questions About These Terms?
            </h2>
            <p className="mb-4 font-medium">
              If you have any questions about these Terms of Service, please contact us:
            </p>
            <div className="space-y-2">
              <p><strong>Email:</strong> legal@deck12.com</p>
              <p><strong>Phone:</strong> +1 (555) 123-4567</p>
              <p><strong>Address:</strong> 123 Skate Plaza, Street City, SC 12345, United States</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsOfServicePage;