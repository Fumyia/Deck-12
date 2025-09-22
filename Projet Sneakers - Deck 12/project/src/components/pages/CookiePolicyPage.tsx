import React from 'react';
import { Cookie, Settings, Eye, BarChart3, Target, Shield } from 'lucide-react';

const CookiePolicyPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-purple-900">
      {/* Header */}
      <section className="relative py-20 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 left-20 text-9xl font-black text-purple-600 transform -rotate-12">COOKIES</div>
          <div className="absolute bottom-20 right-20 text-6xl font-black text-yellow-400 transform rotate-12">POLICY</div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-black mb-6 uppercase tracking-wider">
              Cookie
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400"> Policy</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto font-medium">
              Learn how we use cookies and similar technologies to enhance your browsing experience.
            </p>
            <p className="text-sm text-gray-400 mt-4">
              Last updated: January 2024 | GDPR & CCPA Compliant
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Quick Overview */}
        <div className="bg-white rounded-none shadow-2xl p-8 border-2 border-purple-600 mb-8">
          <h2 className="text-2xl font-black text-gray-900 mb-6 uppercase tracking-wide">
            Cookie Overview
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start">
              <Cookie className="h-6 w-6 text-purple-600 mr-3 mt-1" />
              <div>
                <h3 className="font-black text-gray-900 uppercase tracking-wide">What Are Cookies</h3>
                <p className="text-gray-600 text-sm">Small text files stored on your device</p>
              </div>
            </div>
            <div className="flex items-start">
              <Settings className="h-6 w-6 text-purple-600 mr-3 mt-1" />
              <div>
                <h3 className="font-black text-gray-900 uppercase tracking-wide">Your Control</h3>
                <p className="text-gray-600 text-sm">Manage cookie preferences anytime</p>
              </div>
            </div>
            <div className="flex items-start">
              <Eye className="h-6 w-6 text-purple-600 mr-3 mt-1" />
              <div>
                <h3 className="font-black text-gray-900 uppercase tracking-wide">Transparency</h3>
                <p className="text-gray-600 text-sm">Clear information about cookie usage</p>
              </div>
            </div>
            <div className="flex items-start">
              <Shield className="h-6 w-6 text-purple-600 mr-3 mt-1" />
              <div>
                <h3 className="font-black text-gray-900 uppercase tracking-wide">Privacy First</h3>
                <p className="text-gray-600 text-sm">Respect for your privacy choices</p>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Sections */}
        <div className="space-y-8">
          {/* What Are Cookies */}
          <div className="bg-white rounded-none shadow-2xl p-8 border-2 border-purple-600">
            <h2 className="text-2xl font-black text-gray-900 mb-6 uppercase tracking-wide">
              1. What Are Cookies?
            </h2>
            
            <div className="space-y-4 text-gray-600">
              <p>
                Cookies are small text files that are placed on your computer or mobile device when you visit a website. They are widely used to make websites work more efficiently and provide information to website owners.
              </p>
              <p>
                Cookies allow websites to remember your preferences, login status, shopping cart contents, and other information that makes your browsing experience more convenient and personalized.
              </p>
              <p>
                We use cookies and similar technologies (such as web beacons, pixels, and local storage) to enhance your experience on our website and provide you with relevant content and advertisements.
              </p>
            </div>
          </div>

          {/* Types of Cookies */}
          <div className="bg-white rounded-none shadow-2xl p-8 border-2 border-purple-600">
            <h2 className="text-2xl font-black text-gray-900 mb-6 uppercase tracking-wide">
              2. Types of Cookies We Use
            </h2>
            
            <div className="space-y-8">
              {/* Essential Cookies */}
              <div className="border-l-4 border-green-500 pl-6">
                <div className="flex items-center mb-3">
                  <Shield className="h-6 w-6 text-green-500 mr-3" />
                  <h3 className="text-lg font-black text-gray-900 uppercase tracking-wide">
                    Essential Cookies (Always Active)
                  </h3>
                </div>
                <p className="text-gray-600 mb-3">
                  These cookies are necessary for the website to function properly and cannot be disabled.
                </p>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-bold text-gray-900 mb-2">Purpose:</h4>
                  <ul className="list-disc list-inside text-gray-600 space-y-1">
                    <li>Shopping cart functionality</li>
                    <li>User authentication and security</li>
                    <li>Website navigation and basic features</li>
                    <li>Load balancing and performance</li>
                    <li>Fraud prevention and security</li>
                  </ul>
                  <p className="text-sm text-gray-500 mt-3">
                    <strong>Retention:</strong> Session cookies (deleted when browser closes) or up to 1 year
                  </p>
                </div>
              </div>

              {/* Analytics Cookies */}
              <div className="border-l-4 border-blue-500 pl-6">
                <div className="flex items-center mb-3">
                  <BarChart3 className="h-6 w-6 text-blue-500 mr-3" />
                  <h3 className="text-lg font-black text-gray-900 uppercase tracking-wide">
                    Analytics Cookies (Optional)
                  </h3>
                </div>
                <p className="text-gray-600 mb-3">
                  These cookies help us understand how visitors interact with our website.
                </p>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-bold text-gray-900 mb-2">Purpose:</h4>
                  <ul className="list-disc list-inside text-gray-600 space-y-1">
                    <li>Website traffic analysis</li>
                    <li>Popular pages and products</li>
                    <li>User behavior patterns</li>
                    <li>Website performance optimization</li>
                    <li>Error tracking and debugging</li>
                  </ul>
                  <p className="text-sm text-gray-500 mt-3">
                    <strong>Retention:</strong> Up to 2 years<br />
                    <strong>Third Parties:</strong> Google Analytics, Hotjar
                  </p>
                </div>
              </div>

              {/* Marketing Cookies */}
              <div className="border-l-4 border-purple-500 pl-6">
                <div className="flex items-center mb-3">
                  <Target className="h-6 w-6 text-purple-500 mr-3" />
                  <h3 className="text-lg font-black text-gray-900 uppercase tracking-wide">
                    Marketing Cookies (Optional)
                  </h3>
                </div>
                <p className="text-gray-600 mb-3">
                  These cookies are used to deliver personalized advertisements and measure campaign effectiveness.
                </p>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-bold text-gray-900 mb-2">Purpose:</h4>
                  <ul className="list-disc list-inside text-gray-600 space-y-1">
                    <li>Personalized product recommendations</li>
                    <li>Targeted advertising campaigns</li>
                    <li>Social media integration</li>
                    <li>Retargeting and remarketing</li>
                    <li>Advertisement performance tracking</li>
                  </ul>
                  <p className="text-sm text-gray-500 mt-3">
                    <strong>Retention:</strong> Up to 1 year<br />
                    <strong>Third Parties:</strong> Facebook Pixel, Google Ads, Instagram
                  </p>
                </div>
              </div>

              {/* Preference Cookies */}
              <div className="border-l-4 border-yellow-500 pl-6">
                <div className="flex items-center mb-3">
                  <Settings className="h-6 w-6 text-yellow-500 mr-3" />
                  <h3 className="text-lg font-black text-gray-900 uppercase tracking-wide">
                    Preference Cookies (Optional)
                  </h3>
                </div>
                <p className="text-gray-600 mb-3">
                  These cookies remember your preferences and settings to enhance your experience.
                </p>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-bold text-gray-900 mb-2">Purpose:</h4>
                  <ul className="list-disc list-inside text-gray-600 space-y-1">
                    <li>Language and region preferences</li>
                    <li>Currency and measurement units</li>
                    <li>Theme and display preferences</li>
                    <li>Recently viewed products</li>
                    <li>Wishlist and favorites</li>
                  </ul>
                  <p className="text-sm text-gray-500 mt-3">
                    <strong>Retention:</strong> Up to 1 year
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Third-Party Cookies */}
          <div className="bg-white rounded-none shadow-2xl p-8 border-2 border-purple-600">
            <h2 className="text-2xl font-black text-gray-900 mb-6 uppercase tracking-wide">
              3. Third-Party Services
            </h2>
            
            <div className="space-y-6">
              <p className="text-gray-600">
                We work with trusted third-party services that may set their own cookies. These services help us provide better functionality and understand our audience.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-black text-gray-900 mb-2 uppercase tracking-wide">Google Analytics</h3>
                  <p className="text-gray-600 text-sm mb-2">Website traffic and user behavior analysis</p>
                  <p className="text-xs text-gray-500">
                    <strong>Privacy Policy:</strong> <a href="https://policies.google.com/privacy" className=\"text-purple-600 hover:underline">Google Privacy Policy</a>
                  </p>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-black text-gray-900 mb-2 uppercase tracking-wide">Stripe</h3>
                  <p className="text-gray-600 text-sm mb-2">Secure payment processing</p>
                  <p className="text-xs text-gray-500">
                    <strong>Privacy Policy:</strong> <a href="https://stripe.com/privacy" className=\"text-purple-600 hover:underline">Stripe Privacy Policy</a>
                  </p>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-black text-gray-900 mb-2 uppercase tracking-wide">Facebook Pixel</h3>
                  <p className="text-gray-600 text-sm mb-2">Social media advertising and analytics</p>
                  <p className="text-xs text-gray-500">
                    <strong>Privacy Policy:</strong> <a href="https://www.facebook.com/privacy/policy/" className=\"text-purple-600 hover:underline">Facebook Privacy Policy</a>
                  </p>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-black text-gray-900 mb-2 uppercase tracking-wide">Hotjar</h3>
                  <p className="text-gray-600 text-sm mb-2">User experience and heatmap analysis</p>
                  <p className="text-xs text-gray-500">
                    <strong>Privacy Policy:</strong> <a href="https://www.hotjar.com/legal/policies/privacy/" className=\"text-purple-600 hover:underline">Hotjar Privacy Policy</a>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Managing Cookies */}
          <div className="bg-white rounded-none shadow-2xl p-8 border-2 border-purple-600">
            <h2 className="text-2xl font-black text-gray-900 mb-6 uppercase tracking-wide">
              4. Managing Your Cookie Preferences
            </h2>
            
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-black text-gray-900 mb-3 uppercase tracking-wide">
                  Cookie Consent Banner
                </h3>
                <p className="text-gray-600 mb-3">
                  When you first visit our website, you'll see a cookie consent banner where you can:
                </p>
                <ul className="list-disc list-inside text-gray-600 space-y-1 ml-4">
                  <li>Accept all cookies</li>
                  <li>Reject non-essential cookies</li>
                  <li>Customize your preferences</li>
                  <li>Learn more about each cookie type</li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-black text-gray-900 mb-3 uppercase tracking-wide">
                  Browser Settings
                </h3>
                <p className="text-gray-600 mb-3">
                  You can also manage cookies through your browser settings:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-bold text-gray-900 mb-2">Chrome</h4>
                    <p className="text-sm text-gray-600">Settings → Privacy and Security → Cookies</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-bold text-gray-900 mb-2">Firefox</h4>
                    <p className="text-sm text-gray-600">Options → Privacy & Security → Cookies</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-bold text-gray-900 mb-2">Safari</h4>
                    <p className="text-sm text-gray-600">Preferences → Privacy → Cookies</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-bold text-gray-900 mb-2">Edge</h4>
                    <p className="text-sm text-gray-600">Settings → Cookies and Site Permissions</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-black text-gray-900 mb-3 uppercase tracking-wide">
                  Opt-Out Links
                </h3>
                <p className="text-gray-600 mb-3">
                  You can opt out of specific tracking services:
                </p>
                <ul className="list-disc list-inside text-gray-600 space-y-1 ml-4">
                  <li><a href="https://tools.google.com/dlpage/gaoptout" className="text-purple-600 hover:underline">Google Analytics Opt-out</a></li>
                  <li><a href="https://www.facebook.com/settings?tab=ads" className="text-purple-600 hover:underline">Facebook Ad Preferences</a></li>
                  <li><a href="http://optout.networkadvertising.org/" className="text-purple-600 hover:underline">Network Advertising Initiative</a></li>
                  <li><a href="http://optout.aboutads.info/" className="text-purple-600 hover:underline">Digital Advertising Alliance</a></li>
                </ul>
              </div>
            </div>
          </div>

          {/* Impact of Disabling Cookies */}
          <div className="bg-white rounded-none shadow-2xl p-8 border-2 border-purple-600">
            <h2 className="text-2xl font-black text-gray-900 mb-6 uppercase tracking-wide">
              5. Impact of Disabling Cookies
            </h2>
            
            <div className="space-y-4">
              <p className="text-gray-600">
                While you can disable cookies, please note that this may affect your browsing experience:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-black text-gray-900 mb-3 uppercase tracking-wide text-red-600">
                    Disabled Features
                  </h3>
                  <ul className="list-disc list-inside text-gray-600 space-y-2">
                    <li>Shopping cart may not work properly</li>
                    <li>Login status not remembered</li>
                    <li>Preferences reset on each visit</li>
                    <li>Personalized recommendations unavailable</li>
                    <li>Some website features may not function</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-black text-gray-900 mb-3 uppercase tracking-wide text-green-600">
                    Still Available
                  </h3>
                  <ul className="list-disc list-inside text-gray-600 space-y-2">
                    <li>Browse products and content</li>
                    <li>Make purchases (with manual login)</li>
                    <li>Contact customer service</li>
                    <li>Access public information</li>
                    <li>Use basic website navigation</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Updates to Policy */}
          <div className="bg-white rounded-none shadow-2xl p-8 border-2 border-purple-600">
            <h2 className="text-2xl font-black text-gray-900 mb-6 uppercase tracking-wide">
              6. Updates to This Policy
            </h2>
            
            <div className="space-y-4 text-gray-600">
              <p>
                We may update this Cookie Policy from time to time to reflect changes in our practices, technology, legal requirements, or other factors.
              </p>
              <p>
                When we make significant changes, we will notify you by:
              </p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Updating the "Last Updated" date at the top of this policy</li>
                <li>Displaying a prominent notice on our website</li>
                <li>Sending an email notification (if you have an account)</li>
                <li>Requesting renewed consent for new cookie types</li>
              </ul>
            </div>
          </div>

          {/* Contact Information */}
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-8 rounded-none shadow-2xl border-2 border-yellow-400">
            <h2 className="text-2xl font-black mb-6 uppercase tracking-wide">
              Questions About Cookies?
            </h2>
            <p className="mb-4 font-medium">
              If you have questions about our use of cookies or this policy, please contact us:
            </p>
            <div className="space-y-2">
              <p><strong>Email:</strong> privacy@deck12.com</p>
              <p><strong>Phone:</strong> +1 (555) 123-4567</p>
              <p><strong>Address:</strong> 123 Skate Plaza, Street City, SC 12345, United States</p>
            </div>
            <div className="mt-6 pt-6 border-t border-white/20">
              <button className="bg-white text-purple-600 px-6 py-3 rounded-none font-black uppercase tracking-wide hover:bg-gray-100 transition-colors">
                Manage Cookie Preferences
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CookiePolicyPage;