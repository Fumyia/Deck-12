import React from 'react';
import Hero from '../Hero';
import FeaturedProducts from '../FeaturedProducts';

interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  isNew?: boolean;
  isSale?: boolean;
}

interface HomePageProps {
  onNavigate: (page: string) => void;
  onAddToCart: (product: Product) => void;
}

const HomePage: React.FC<HomePageProps> = ({ onNavigate, onAddToCart }) => {
  return (
    <div>
      <Hero onShopClick={() => onNavigate('shop')} />
      <FeaturedProducts onAddToCart={onAddToCart} onNavigate={onNavigate} />
      
      {/* Brand Values Section */}
      <section className="py-16 bg-gray-100 relative">
        {/* Graffiti-style background */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 left-20 text-8xl font-black text-purple-600 transform -rotate-12">AUTHENTIC</div>
          <div className="absolute bottom-32 right-32 text-6xl font-black text-yellow-500 transform rotate-6">STREET</div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4 uppercase tracking-wider">
              Why Skaters Choose
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">Deck 12</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-white rounded-none shadow-lg border-l-4 border-purple-600">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-none flex items-center justify-center mx-auto mb-6 transform rotate-45">
                <div className="w-8 h-8 bg-white rounded-none transform -rotate-45"></div>
              </div>
              <h3 className="text-xl font-black mb-3 uppercase tracking-wide">Street Authentic</h3>
              <p className="text-gray-600 font-medium">Real deal kicks from core skate brands. No bootlegs, no BS - just authentic street heat.</p>
            </div>
            <div className="text-center p-6 bg-white rounded-none shadow-lg border-l-4 border-yellow-500">
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-none flex items-center justify-center mx-auto mb-6 transform rotate-45">
                <div className="w-8 h-8 bg-white rounded-none transform -rotate-45"></div>
              </div>
              <h3 className="text-xl font-black mb-3 uppercase tracking-wide">Fast Drop</h3>
              <p className="text-gray-600 font-medium">Lightning fast shipping worldwide. Get your kicks delivered before your next session.</p>
            </div>
            <div className="text-center p-6 bg-white rounded-none shadow-lg border-l-4 border-pink-600">
              <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-red-500 rounded-none flex items-center justify-center mx-auto mb-6 transform rotate-45">
                <div className="w-8 h-8 bg-white rounded-none transform -rotate-45"></div>
              </div>
              <h3 className="text-xl font-black mb-3 uppercase tracking-wide">Skater Guarantee</h3>
              <p className="text-gray-600 font-medium">30-day return policy. If they don't perform on the streets, send 'em back.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;