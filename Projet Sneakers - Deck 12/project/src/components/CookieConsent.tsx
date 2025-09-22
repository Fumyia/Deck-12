import React, { useState, useEffect } from 'react';
import { Cookie, X, Shield, Info } from 'lucide-react';

const CookieConsent: React.FC = () => {
  const [showBanner, setShowBanner] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    // Check if user has already made a choice
    const cookieConsent = localStorage.getItem('cookieConsent');
    if (!cookieConsent) {
      // Show banner after a short delay for better UX
      setTimeout(() => setShowBanner(true), 1000);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookieConsent', 'accepted');
    localStorage.setItem('cookieConsentDate', new Date().toISOString());
    setShowBanner(false);
    
    // Enable analytics/tracking here if needed
    console.log('Cookies accepted - Analytics enabled');
  };

  const handleDeny = () => {
    localStorage.setItem('cookieConsent', 'denied');
    localStorage.setItem('cookieConsentDate', new Date().toISOString());
    setShowBanner(false);
    
    // Disable analytics/tracking and clear existing cookies
    console.log('Cookies denied - Analytics disabled');
    
    // Clear any existing tracking cookies (example)
    document.cookie.split(";").forEach(function(c) { 
      document.cookie = c.replace(/^ +/, "").replace(/=.*/, "=;expires=" + new Date().toUTCString() + ";path=/"); 
    });
  };

  const handleClose = () => {
    setShowBanner(false);
    // Don't save preference if they just close - banner will show again
  };

  if (!showBanner) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm"></div>
      
      {/* Cookie Banner */}
      <div className="relative bg-white rounded-lg shadow-2xl border-2 border-purple-600 max-w-2xl w-full">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-none flex items-center justify-center mr-4">
              <Cookie className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-black text-gray-900 uppercase tracking-wide">Cookie Consent</h3>
              <p className="text-sm text-gray-600">GDPR Compliance Required</p>
            </div>
          </div>
          <button
            onClick={handleClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="h-5 w-5 text-gray-500" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          <p className="text-gray-700 mb-4 leading-relaxed font-medium">
            We use cookies to enhance your browsing experience, provide personalized content, and analyze our traffic. 
            By clicking "Accept All", you consent to our use of cookies.
          </p>

          {/* Cookie Details Toggle */}
          <button
            onClick={() => setShowDetails(!showDetails)}
            className="flex items-center text-purple-600 hover:text-purple-700 font-medium mb-4 transition-colors"
          >
            <Info className="h-4 w-4 mr-2" />
            {showDetails ? 'Hide Details' : 'Show Cookie Details'}
          </button>

          {/* Detailed Information */}
          {showDetails && (
            <div className="bg-gray-50 rounded-lg p-4 mb-6 border border-gray-200">
              <div className="space-y-4">
                <div>
                  <h4 className="font-black text-gray-900 uppercase tracking-wide text-sm mb-2">Essential Cookies</h4>
                  <p className="text-sm text-gray-600">
                    Required for basic site functionality, shopping cart, user authentication, and security. These cannot be disabled as they are necessary for the website to function properly.
                  </p>
                </div>
                <div>
                  <h4 className="font-black text-gray-900 uppercase tracking-wide text-sm mb-2">Analytics Cookies</h4>
                  <p className="text-sm text-gray-600">
                    Help us understand how visitors interact with our website by collecting anonymous information about page views, popular products, and user behavior patterns. This data helps us improve our website and services.
                  </p>
                </div>
                <div>
                  <h4 className="font-black text-gray-900 uppercase tracking-wide text-sm mb-2">Marketing Cookies</h4>
                  <p className="text-sm text-gray-600">
                    Used to deliver personalized advertisements, product recommendations, and measure campaign effectiveness. These cookies may track you across different websites to show relevant ads.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Privacy Policy Link */}
          <div className="flex items-center text-sm text-gray-600 mb-6">
            <Shield className="h-4 w-4 mr-2 text-purple-600" />
            <span>
              Read our{' '}
              <button 
                onClick={() => window.location.hash = 'legal'}
                className="text-purple-600 hover:text-purple-700 font-medium underline"
              >
                Legal Information
              </button>
              {' '}for privacy, terms, and cookie details.
            </span>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={handleAccept}
              className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 px-6 rounded-none font-black uppercase tracking-wider hover:from-purple-700 hover:to-pink-700 transition-colors border-2 border-yellow-400"
            >
              Accept All Cookies
            </button>
            <button
              onClick={handleDeny}
              className="flex-1 bg-gray-900 text-white py-3 px-6 rounded-none font-black uppercase tracking-wider hover:bg-gray-800 transition-colors border-2 border-gray-700"
            >
              Deny All Cookies
            </button>
          </div>

          {/* Additional Info */}
          <p className="text-xs text-gray-500 mt-4 text-center">
            You can change your cookie preferences at any time in your browser settings or by contacting us at privacy@deck12.com. For more information about your rights under GDPR, please see our Legal Information page.
          </p>
        </div>
      </div>
    </div>
  );
};

export default CookieConsent;