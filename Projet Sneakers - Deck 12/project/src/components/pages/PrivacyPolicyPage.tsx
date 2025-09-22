import React from 'react';
import { Shield, Eye, Lock, Users, Database, Mail, Phone, MapPin } from 'lucide-react';

const PrivacyPolicyPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-purple-900">
      {/* Header */}
      <section className="relative py-20 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 left-20 text-9xl font-black text-purple-600 transform -rotate-12">PRIVACY</div>
          <div className="absolute bottom-20 right-20 text-6xl font-black text-yellow-400 transform rotate-12">GDPR</div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-black mb-6 uppercase tracking-wider">
              Privacy
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400"> Policy</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto font-medium">
              Your privacy matters. Learn how we collect, use, and protect your personal data.
            </p>
            <p className="text-sm text-gray-400 mt-4">
              Last updated: January 2024 | GDPR Compliant
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Quick Overview */}
        <div className="bg-white rounded-none shadow-2xl p-8 border-2 border-purple-600 mb-8">
          <h2 className="text-2xl font-black text-gray-900 mb-6 uppercase tracking-wide">
            Your Rights at a Glance
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start">
              <Shield className="h-6 w-6 text-purple-600 mr-3 mt-1" />
              <div>
                <h3 className="font-black text-gray-900 uppercase tracking-wide">Data Protection</h3>
                <p className="text-gray-600 text-sm">Your data is encrypted and securely stored</p>
              </div>
            </div>
            <div className="flex items-start">
              <Eye className="h-6 w-6 text-purple-600 mr-3 mt-1" />
              <div>
                <h3 className="font-black text-gray-900 uppercase tracking-wide">Transparency</h3>
                <p className="text-gray-600 text-sm">Clear information about data usage</p>
              </div>
            </div>
            <div className="flex items-start">
              <Lock className="h-6 w-6 text-purple-600 mr-3 mt-1" />
              <div>
                <h3 className="font-black text-gray-900 uppercase tracking-wide">Your Control</h3>
                <p className="text-gray-600 text-sm">Access, modify, or delete your data anytime</p>
              </div>
            </div>
            <div className="flex items-start">
              <Users className="h-6 w-6 text-purple-600 mr-3 mt-1" />
              <div>
                <h3 className="font-black text-gray-900 uppercase tracking-wide">No Sharing</h3>
                <p className="text-gray-600 text-sm">We never sell your personal information</p>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Sections */}
        <div className="space-y-8">
          {/* Data Collection */}
          <div className="bg-white rounded-none shadow-2xl p-8 border-2 border-purple-600">
            <h2 className="text-2xl font-black text-gray-900 mb-6 uppercase tracking-wide">
              1. Information We Collect
            </h2>
            
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-black text-gray-900 mb-3 uppercase tracking-wide">
                  Personal Information
                </h3>
                <ul className="list-disc list-inside text-gray-600 space-y-2">
                  <li>Name and contact information (email, phone, address)</li>
                  <li>Account credentials and preferences</li>
                  <li>Payment information (processed securely by Stripe)</li>
                  <li>Order history and purchase preferences</li>
                  <li>Customer service communications</li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-black text-gray-900 mb-3 uppercase tracking-wide">
                  Technical Information
                </h3>
                <ul className="list-disc list-inside text-gray-600 space-y-2">
                  <li>IP address and browser information</li>
                  <li>Device type and operating system</li>
                  <li>Website usage patterns and preferences</li>
                  <li>Cookies and similar tracking technologies</li>
                </ul>
              </div>
            </div>
          </div>

          {/* How We Use Data */}
          <div className="bg-white rounded-none shadow-2xl p-8 border-2 border-purple-600">
            <h2 className="text-2xl font-black text-gray-900 mb-6 uppercase tracking-wide">
              2. How We Use Your Information
            </h2>
            
            <div className="space-y-4">
              <div className="flex items-start">
                <div className="w-2 h-2 bg-purple-600 rounded-full mr-3 mt-2"></div>
                <p className="text-gray-600"><strong>Order Processing:</strong> To fulfill your orders, process payments, and provide customer support</p>
              </div>
              <div className="flex items-start">
                <div className="w-2 h-2 bg-purple-600 rounded-full mr-3 mt-2"></div>
                <p className="text-gray-600"><strong>Communication:</strong> To send order updates, newsletters, and respond to inquiries</p>
              </div>
              <div className="flex items-start">
                <div className="w-2 h-2 bg-purple-600 rounded-full mr-3 mt-2"></div>
                <p className="text-gray-600"><strong>Personalization:</strong> To recommend products and customize your shopping experience</p>
              </div>
              <div className="flex items-start">
                <div className="w-2 h-2 bg-purple-600 rounded-full mr-3 mt-2"></div>
                <p className="text-gray-600"><strong>Analytics:</strong> To improve our website, products, and services</p>
              </div>
              <div className="flex items-start">
                <div className="w-2 h-2 bg-purple-600 rounded-full mr-3 mt-2"></div>
                <p className="text-gray-600"><strong>Legal Compliance:</strong> To comply with applicable laws and regulations</p>
              </div>
            </div>
          </div>

          {/* GDPR Rights */}
          <div className="bg-white rounded-none shadow-2xl p-8 border-2 border-purple-600">
            <h2 className="text-2xl font-black text-gray-900 mb-6 uppercase tracking-wide">
              3. Your GDPR Rights
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <h3 className="font-black text-purple-600 uppercase tracking-wide">Right to Access</h3>
                  <p className="text-gray-600 text-sm">Request a copy of your personal data</p>
                </div>
                <div>
                  <h3 className="font-black text-purple-600 uppercase tracking-wide">Right to Rectification</h3>
                  <p className="text-gray-600 text-sm">Correct inaccurate personal data</p>
                </div>
                <div>
                  <h3 className="font-black text-purple-600 uppercase tracking-wide">Right to Erasure</h3>
                  <p className="text-gray-600 text-sm">Request deletion of your data</p>
                </div>
                <div>
                  <h3 className="font-black text-purple-600 uppercase tracking-wide">Right to Portability</h3>
                  <p className="text-gray-600 text-sm">Transfer your data to another service</p>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <h3 className="font-black text-purple-600 uppercase tracking-wide">Right to Restrict</h3>
                  <p className="text-gray-600 text-sm">Limit how we process your data</p>
                </div>
                <div>
                  <h3 className="font-black text-purple-600 uppercase tracking-wide">Right to Object</h3>
                  <p className="text-gray-600 text-sm">Object to certain data processing</p>
                </div>
                <div>
                  <h3 className="font-black text-purple-600 uppercase tracking-wide">Right to Withdraw</h3>
                  <p className="text-gray-600 text-sm">Withdraw consent at any time</p>
                </div>
                <div>
                  <h3 className="font-black text-purple-600 uppercase tracking-wide">Right to Complain</h3>
                  <p className="text-gray-600 text-sm">File a complaint with authorities</p>
                </div>
              </div>
            </div>
          </div>

          {/* Cookies */}
          <div className="bg-white rounded-none shadow-2xl p-8 border-2 border-purple-600">
            <h2 className="text-2xl font-black text-gray-900 mb-6 uppercase tracking-wide">
              4. Cookies and Tracking
            </h2>
            
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-black text-gray-900 mb-3 uppercase tracking-wide">
                  Essential Cookies
                </h3>
                <p className="text-gray-600 mb-2">Required for basic website functionality:</p>
                <ul className="list-disc list-inside text-gray-600 space-y-1 ml-4">
                  <li>Shopping cart and checkout process</li>
                  <li>User authentication and security</li>
                  <li>Website preferences and settings</li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-black text-gray-900 mb-3 uppercase tracking-wide">
                  Analytics Cookies
                </h3>
                <p className="text-gray-600 mb-2">Help us understand website usage (with your consent):</p>
                <ul className="list-disc list-inside text-gray-600 space-y-1 ml-4">
                  <li>Page views and user interactions</li>
                  <li>Popular products and features</li>
                  <li>Website performance metrics</li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-black text-gray-900 mb-3 uppercase tracking-wide">
                  Marketing Cookies
                </h3>
                <p className="text-gray-600 mb-2">For personalized advertising (with your consent):</p>
                <ul className="list-disc list-inside text-gray-600 space-y-1 ml-4">
                  <li>Product recommendations</li>
                  <li>Targeted advertisements</li>
                  <li>Social media integration</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Data Security */}
          <div className="bg-white rounded-none shadow-2xl p-8 border-2 border-purple-600">
            <h2 className="text-2xl font-black text-gray-900 mb-6 uppercase tracking-wide">
              5. Data Security
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-black text-gray-900 mb-3 uppercase tracking-wide">
                  Technical Measures
                </h3>
                <ul className="list-disc list-inside text-gray-600 space-y-2">
                  <li>SSL/TLS encryption for data transmission</li>
                  <li>Secure data storage with encryption at rest</li>
                  <li>Regular security audits and updates</li>
                  <li>Access controls and authentication</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-black text-gray-900 mb-3 uppercase tracking-wide">
                  Organizational Measures
                </h3>
                <ul className="list-disc list-inside text-gray-600 space-y-2">
                  <li>Staff training on data protection</li>
                  <li>Data processing agreements with partners</li>
                  <li>Incident response procedures</li>
                  <li>Regular compliance reviews</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="bg-white rounded-none shadow-2xl p-8 border-2 border-purple-600">
            <h2 className="text-2xl font-black text-gray-900 mb-6 uppercase tracking-wide">
              6. Contact Us
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-black text-gray-900 mb-3 uppercase tracking-wide">
                  Data Protection Officer
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <Mail className="h-5 w-5 text-purple-600 mr-3" />
                    <span className="text-gray-600">privacy@deck12.com</span>
                  </div>
                  <div className="flex items-center">
                    <Phone className="h-5 w-5 text-purple-600 mr-3" />
                    <span className="text-gray-600">+1 (555) 123-4567</span>
                  </div>
                  <div className="flex items-start">
                    <MapPin className="h-5 w-5 text-purple-600 mr-3 mt-1" />
                    <span className="text-gray-600">123 Skate Plaza<br />Street City, SC 12345<br />United States</span>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-black text-gray-900 mb-3 uppercase tracking-wide">
                  EU Representative
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <Mail className="h-5 w-5 text-purple-600 mr-3" />
                    <span className="text-gray-600">eu-privacy@deck12.com</span>
                  </div>
                  <div className="flex items-start">
                    <MapPin className="h-5 w-5 text-purple-600 mr-3 mt-1" />
                    <span className="text-gray-600">Deck 12 EU<br />Privacy Department<br />Berlin, Germany</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicyPage;