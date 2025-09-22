import React from 'react';
import ProductCard from './ProductCard';
import sneakersDatabase from '../data/sneakersDatabase.json';

interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  brand?: string;
  isNew?: boolean;
  isSale?: boolean;
}

interface FeaturedProductsProps {
  onAddToCart: (product: Product) => void;
  onNavigate?: (page: string) => void;
}

const FeaturedProducts: React.FC<FeaturedProductsProps> = ({ onAddToCart, onNavigate }) => {
  // Get featured products (mix of new and sale items)
  const featuredProducts: Product[] = sneakersDatabase
    .filter(product => product.isNew || product.isSale)
    .slice(0, 6);

  return (
    <section className="py-16 bg-gradient-to-br from-gray-900 via-black to-purple-900 relative overflow-hidden">
      {/* Urban background elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 text-9xl font-black text-purple-500 transform -rotate-45">DECK</div>
        <div className="absolute bottom-20 right-20 text-6xl font-black text-yellow-400 transform rotate-12">12</div>
        <div className="absolute top-1/2 left-1/3 text-4xl font-black text-pink-500 transform -rotate-12">SKATE</div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4 uppercase tracking-wider">
            Street Tested
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Heat Collection</span>
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto font-medium">
            Curated kicks for skaters who demand performance and style. From street sessions to vert ramps, these are the shoes that get it done.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
              onViewDetails={(product) => {
                sessionStorage.setItem('selectedProduct', JSON.stringify(product));
                // Force navigation to work multiple times
                if (window.location.hash === '#product') {
                  window.location.hash = '';
                  setTimeout(() => {
                    window.location.hash = 'product';
                  }, 10);
                } else {
                  window.location.hash = 'product';
                }
              }}
            />
          ))}
        </div>

        <div className="text-center mt-12">
          <button 
            onClick={() => onNavigate && onNavigate('shop')}
            className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-none text-lg font-black uppercase tracking-wider hover:from-purple-700 hover:to-pink-700 transition-colors duration-300 transform hover:scale-105 border-2 border-yellow-400"
          >
            See All Heat
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;