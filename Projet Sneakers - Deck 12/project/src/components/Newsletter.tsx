import React, { useState } from 'react';
import { Mail, CheckCircle } from 'lucide-react';

const Newsletter: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubmitting(true);
      
      // Simulate API call to collect email
      setTimeout(() => {
        console.log('Email collected:', email);
        // Here you would typically send the email to your backend/database
        // For now, we'll just log it and show success message
        
        setIsSubscribed(true);
        setIsSubmitting(false);
        
        // Hide success message after 3 seconds
        setTimeout(() => {
          setIsSubscribed(false);
          setEmail(''); // Clear email after success message disappears
        }, 3000);
      }, 1000);
    }
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
    // Reset success state if user starts typing again
    if (isSubscribed) {
      setIsSubscribed(false);
    }
  };

  return (
    <section className="bg-gradient-to-r from-black via-purple-900 to-black text-white py-16 relative overflow-hidden">
      {/* Urban elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 right-10 text-6xl font-black text-yellow-400 transform rotate-12">SUBSCRIBE</div>
        <div className="absolute bottom-10 left-10 text-4xl font-black text-pink-500 transform -rotate-6">CULTURE</div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <Mail className="h-16 w-16 text-purple-400 mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-black mb-4 uppercase tracking-wider">
              Stay in the
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Culture</span>
            </h2>
            <p className="text-xl text-gray-300 font-medium">
              Get the inside scoop on drops, street culture updates, and exclusive skater deals.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={handleEmailChange}
              placeholder="Drop your email"
              className="flex-1 px-6 py-3 rounded-none text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 font-medium bg-white border-2 border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed focus:border-purple-500"
              required
              disabled={isSubmitting}
            />
            <button
              type="submit"
              className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-3 rounded-none font-black uppercase tracking-wider hover:from-purple-700 hover:to-pink-700 transition-colors duration-300 whitespace-nowrap border-2 border-yellow-400 disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Joining...' : 'Join Up'}
            </button>
          </form>

          {isSubscribed && (
            <div className="mt-4 flex items-center justify-center text-green-400 animate-fade-in">
              <CheckCircle className="h-5 w-5 mr-2" />
              <span className="font-bold">Welcome to the culture! Email: {email}</span>
            </div>
          )}

          <p className="text-sm text-gray-400 mt-4">
            We respect your privacy and comply with GDPR. No spam, just street heat. You can unsubscribe anytime and request deletion of your data. By subscribing, you consent to receive marketing emails as described in our Privacy Policy.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;