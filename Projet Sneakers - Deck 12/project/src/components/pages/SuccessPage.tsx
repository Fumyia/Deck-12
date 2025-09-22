import React, { useEffect, useState } from 'react';
import { CheckCircle, Package, ArrowRight } from 'lucide-react';

interface SuccessPageProps {
  onNavigate: (page: string) => void;
}

const SuccessPage: React.FC<SuccessPageProps> = ({ onNavigate }) => {
  const [sessionId, setSessionId] = useState<string | null>(null);

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const sessionIdParam = urlParams.get('session_id');
    setSessionId(sessionIdParam);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-purple-900 flex items-center justify-center py-8">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-none shadow-2xl p-8 text-center border-2 border-green-500">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="h-12 w-12 text-green-500" />
          </div>
          
          <h1 className="text-3xl font-black text-gray-900 mb-4 uppercase tracking-wider">
            Payment Successful!
          </h1>
          
          <p className="text-lg text-gray-600 mb-8 font-medium">
            Thank you for your order! Your kicks are on their way to you.
          </p>

          {sessionId && (
            <div className="bg-gray-50 p-4 rounded-lg mb-8">
              <p className="text-sm text-gray-600 mb-2">Order Reference:</p>
              <p className="font-mono text-sm text-gray-900 break-all">{sessionId}</p>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-purple-50 p-6 rounded-lg border border-purple-200">
              <Package className="h-8 w-8 text-purple-600 mx-auto mb-4" />
              <h3 className="font-black text-purple-900 mb-2 uppercase tracking-wide">
                Order Processing
              </h3>
              <p className="text-sm text-purple-700">
                We'll send you a confirmation email with tracking details within 24 hours.
              </p>
            </div>
            
            <div className="bg-green-50 p-6 rounded-lg border border-green-200">
              <CheckCircle className="h-8 w-8 text-green-600 mx-auto mb-4" />
              <h3 className="font-black text-green-900 mb-2 uppercase tracking-wide">
                Secure Payment
              </h3>
              <p className="text-sm text-green-700">
                Your payment was processed securely through Stripe.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => onNavigate('home')}
              className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-3 rounded-none font-black uppercase tracking-wider hover:from-purple-700 hover:to-pink-700 transition-colors border-2 border-yellow-400"
            >
              Continue Shopping
            </button>
            <button
              onClick={() => onNavigate('orders')}
              className="bg-gray-900 text-white px-8 py-3 rounded-none font-black uppercase tracking-wider hover:bg-gray-800 transition-colors flex items-center justify-center"
            >
              View Orders
              <ArrowRight className="h-4 w-4 ml-2" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SuccessPage;