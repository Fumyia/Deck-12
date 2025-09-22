import React, { useState, useEffect } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { createCheckoutSession } from '../../lib/stripe';
import { ArrowLeft, CreditCard, Lock } from 'lucide-react';

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  size: string;
  image: string;
}

interface CheckoutPageProps {
  cartItems: CartItem[];
  onBack: () => void;
}

const CheckoutPage: React.FC<CheckoutPageProps> = ({ cartItems, onBack }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = total * 0.08; // 8% tax
  const shipping = total > 75 ? 0 : 8.99;
  const finalTotal = total + tax + shipping;

  const handleCheckout = async () => {
    setIsLoading(true);
    setError(null);

    try {
      // Create checkout session
      const session = await createCheckoutSession(
        cartItems.map(item => ({
          name: `${item.name} (Size: ${item.size})`,
          price: item.price,
          quantity: item.quantity,
          image: item.image
        }))
      );

      // Redirect to Stripe Checkout
      const stripe = await loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);
      if (stripe && session.url) {
        window.location.href = session.url;
      }
    } catch (err) {
      setError('Failed to create checkout session. Please try again.');
      console.error('Checkout error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-purple-900 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center mb-8">
          <button
            onClick={onBack}
            className="flex items-center text-white hover:text-purple-400 transition-colors mr-6"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            Back to Cart
          </button>
          <h1 className="text-3xl font-black text-white uppercase tracking-wider">
            Checkout
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Order Summary */}
          <div className="bg-white rounded-none shadow-2xl p-6 border-2 border-purple-600">
            <h2 className="text-2xl font-black mb-6 uppercase tracking-wide">Order Summary</h2>
            
            <div className="space-y-4 mb-6">
              {cartItems.map((item) => (
                <div key={`${item.id}-${item.size}`} className="flex items-center space-x-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-900">{item.name}</h3>
                    <p className="text-sm text-gray-600">Size: {item.size}</p>
                    <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-purple-600">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-200 pt-4 space-y-2">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Tax:</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping:</span>
                <span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between text-lg font-black border-t border-gray-200 pt-2">
                <span>Total:</span>
                <span className="text-purple-600">${finalTotal.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Payment Section */}
          <div className="bg-white rounded-none shadow-2xl p-6 border-2 border-purple-600">
            <h2 className="text-2xl font-black mb-6 uppercase tracking-wide">Payment</h2>
            
            <div className="mb-6">
              <div className="flex items-center mb-4">
                <Lock className="h-5 w-5 text-green-500 mr-2" />
                <span className="text-sm text-gray-600">Secure SSL encrypted payment</span>
              </div>
              
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg border border-purple-200 mb-6">
                <div className="flex items-center mb-2">
                  <CreditCard className="h-5 w-5 text-purple-600 mr-2" />
                  <span className="font-bold text-purple-900">Stripe Checkout</span>
                </div>
                <p className="text-sm text-purple-700">
                  You'll be redirected to Stripe's secure checkout page to complete your payment.
                </p>
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
                  {error}
                </div>
              )}

              <button
                onClick={handleCheckout}
                disabled={isLoading || cartItems.length === 0}
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 px-6 rounded-none font-black uppercase tracking-wider hover:from-purple-700 hover:to-pink-700 transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed border-2 border-yellow-400"
              >
                {isLoading ? 'Processing...' : `Pay $${finalTotal.toFixed(2)}`}
              </button>

              <div className="mt-4 text-center">
                <p className="text-xs text-gray-500">
                  By completing your purchase, you agree to our Terms of Service and Privacy Policy.
                </p>
              </div>
            </div>

            {/* Security badges */}
            <div className="border-t border-gray-200 pt-4">
              <div className="flex items-center justify-center space-x-4 text-xs text-gray-500">
                <span>🔒 SSL Secured</span>
                <span>💳 Stripe Protected</span>
                <span>✅ PCI Compliant</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;