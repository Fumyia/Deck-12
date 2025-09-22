import React, { useState } from 'react';
import { Shield, Scale, Cookie, FileText, Eye, Lock, Users, Database, Mail, Phone, MapPin, Settings, BarChart3, Target, Info, CheckCircle, AlertTriangle, CreditCard, Truck } from 'lucide-react';

const LegalPage: React.FC = () => {
  const [activeSection, setActiveSection] = useState('privacy');

  const sections = [
    { id: 'privacy', title: 'Privacy Policy', icon: Shield },
    { id: 'terms', title: 'Terms of Service', icon: Scale },
    { id: 'cookies', title: 'Cookie Policy', icon: Cookie }
  ];

  const renderPrivacyPolicy = () => (
    <div className="space-y-8">
      {/* Privacy Policy Quick Overview */}
      <div className="bg-white rounded-none shadow-2xl p-8 border-2 border-purple-600">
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

      {/* Data Collection */}
      <div className="bg-white rounded-none shadow-2xl p-8 border-2 border-purple-600">
        <h2 className="text-2xl font-black text-gray-900 mb-6 uppercase tracking-wide">
          Information We Collect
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

      {/* GDPR Rights */}
      <div className="bg-white rounded-none shadow-2xl p-8 border-2 border-purple-600">
        <h2 className="text-2xl font-black text-gray-900 mb-6 uppercase tracking-wide">
          Your GDPR Rights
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
    </div>
  );

  const renderTermsOfService = () => (
    <div className="space-y-8">
      {/* Terms Overview */}
      <div className="bg-white rounded-none shadow-2xl p-8 border-2 border-purple-600">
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

      {/* Account Terms */}
      <div className="bg-white rounded-none shadow-2xl p-8 border-2 border-purple-600">
        <h2 className="text-2xl font-black text-gray-900 mb-6 uppercase tracking-wide">
          Account Registration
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
        </div>
      </div>

      {/* Shipping and Returns */}
      <div className="bg-white rounded-none shadow-2xl p-8 border-2 border-purple-600">
        <h2 className="text-2xl font-black text-gray-900 mb-6 uppercase tracking-wide">
          Shipping and Returns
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
    </div>
  );

  const renderCookiePolicy = () => (
    <div className="space-y-8">
      {/* Cookie Overview */}
      <div className="bg-white rounded-none shadow-2xl p-8 border-2 border-purple-600">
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

      {/* Types of Cookies */}
      <div className="bg-white rounded-none shadow-2xl p-8 border-2 border-purple-600">
        <h2 className="text-2xl font-black text-gray-900 mb-6 uppercase tracking-wide">
          Types of Cookies We Use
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
            </div>
          </div>
        </div>
      </div>

      {/* Managing Cookies */}
      <div className="bg-white rounded-none shadow-2xl p-8 border-2 border-purple-600">
        <h2 className="text-2xl font-black text-gray-900 mb-6 uppercase tracking-wide">
          Managing Your Cookie Preferences
        </h2>
        
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-black text-gray-900 mb-3 uppercase tracking-wide">
              Browser Settings
            </h3>
            <p className="text-gray-600 mb-3">
              You can manage cookies through your browser settings:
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
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-purple-900">
      {/* Header */}
      <section className="relative py-20 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 left-20 text-9xl font-black text-purple-600 transform -rotate-12">LEGAL</div>
          <div className="absolute bottom-20 right-20 text-6xl font-black text-yellow-400 transform rotate-12">GDPR</div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-black mb-6 uppercase tracking-wider">
              Legal
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400"> Information</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto font-medium">
              Privacy policy, terms of service, and cookie information - all your legal questions answered.
            </p>
            <p className="text-sm text-gray-400 mt-4">
              Last updated: January 2024 | GDPR & CCPA Compliant
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Section Navigation */}
        <div className="bg-black/80 backdrop-blur-sm rounded-lg p-4 mb-8 border border-purple-500">
          <div className="flex flex-wrap gap-4 justify-center">
            {sections.map((section) => {
              const IconComponent = section.icon;
              return (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`flex items-center px-6 py-3 rounded-lg font-black uppercase tracking-wide transition-all duration-300 ${
                    activeSection === section.id
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white border-2 border-yellow-400'
                      : 'bg-gray-700 text-gray-300 hover:bg-gray-600 border-2 border-transparent'
                  }`}
                >
                  <IconComponent className="h-5 w-5 mr-2" />
                  {section.title}
                </button>
              );
            })}
          </div>
        </div>

        {/* Content */}
        <div>
          {activeSection === 'privacy' && renderPrivacyPolicy()}
          {activeSection === 'terms' && renderTermsOfService()}
          {activeSection === 'cookies' && renderCookiePolicy()}
        </div>

        {/* Contact Information */}
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-8 rounded-none shadow-2xl border-2 border-yellow-400 mt-8">
          <h2 className="text-2xl font-black mb-6 uppercase tracking-wide">
            Legal Questions?
          </h2>
          <p className="mb-4 font-medium">
            If you have questions about our legal policies or need to exercise your rights, contact us:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center">
              <Mail className="h-5 w-5 mr-3" />
              <span>legal@deck12.com</span>
            </div>
            <div className="flex items-center">
              <Phone className="h-5 w-5 mr-3" />
              <span>+1 (555) 123-4567</span>
            </div>
            <div className="flex items-center">
              <MapPin className="h-5 w-5 mr-3" />
              <span>123 Skate Plaza, SC 12345</span>
            </div>
          </div>
          <div className="mt-6 pt-6 border-t border-white/20">
            <p className="text-sm opacity-90">
              <strong>Data Protection Officer:</strong> privacy@deck12.com | 
              <strong> EU Representative:</strong> eu-privacy@deck12.com
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LegalPage;