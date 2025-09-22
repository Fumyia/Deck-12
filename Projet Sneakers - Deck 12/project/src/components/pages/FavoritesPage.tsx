import React, { useState, useEffect } from 'react';
import { Heart, ShoppingCart, Trash2, ArrowLeft } from 'lucide-react';
import { useUser } from '../UserContext';
import ProductCard from '../ProductCard';

interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  imageVans?: string;
  imageNikeSB?: string;
  imageAdidas?: string;
  imageConverse?: string;
  imageDCShoes?: string;
  imageEtnies?: string;
  imageEmerica?: string;
  imageNewBalance?: string;
  imageFeiyue?: string;
  imageES?: string;
  category: string;
  brand?: string;
  isNew?: boolean;
  isSale?: boolean;
}

interface FavoritesPageProps {
  onNavigate: (page: string) => void;
  onAddToCart: (product: Product) => void;
}

const FavoritesPage: React.FC<FavoritesPageProps> = ({ onNavigate, onAddToCart }) => {
  const { user } = useUser();
  const [favorites, setFavorites] = useState<Product[]>([]);

  useEffect(() => {
    loadFavorites();
  }, [user]);

  const loadFavorites = () => {
    if (!user) return;
    
    const savedFavorites = localStorage.getItem(`favorites_${user.id}`);
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }
  };

  const removeFavorite = (productId: number) => {
    if (!user) return;
    
    const updatedFavorites = favorites.filter(product => product.id !== productId);
    setFavorites(updatedFavorites);
    localStorage.setItem(`favorites_${user.id}`, JSON.stringify(updatedFavorites));
    
    // Also update the global favorites list
    const globalFavorites = localStorage.getItem('userFavorites');
    const favoritesList = globalFavorites ? JSON.parse(globalFavorites) : [];
    const updatedGlobalFavorites = favoritesList.filter((fav: any) => 
      !(fav.userId === user.id && fav.productId === productId)
    );
    localStorage.setItem('userFavorites', JSON.stringify(updatedGlobalFavorites));
  };

  const clearAllFavorites = () => {
    if (!user) return;
    
    if (confirm('Are you sure you want to remove all favorites?')) {
      setFavorites([]);
      localStorage.removeItem(`favorites_${user.id}`);
      
      // Also clear from global favorites
      const globalFavorites = localStorage.getItem('userFavorites');
      const favoritesList = globalFavorites ? JSON.parse(globalFavorites) : [];
      const updatedGlobalFavorites = favoritesList.filter((fav: any) => fav.userId !== user.id);
      localStorage.setItem('userFavorites', JSON.stringify(updatedGlobalFavorites));
    }
  };

  const handleProductView = (product: Product) => {
    sessionStorage.setItem('selectedProduct', JSON.stringify(product));
    if (window.location.hash === '#product') {
      window.location.hash = '';
      setTimeout(() => {
        window.location.hash = 'product';
      }, 10);
    } else {
      window.location.hash = 'product';
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-purple-900 flex items-center justify-center">
        <div className="bg-white rounded-none shadow-2xl p-8 border-2 border-purple-600 text-center">
          <h2 className="text-2xl font-black text-gray-900 mb-4 uppercase tracking-wide">
            Please Login
          </h2>
          <p className="text-gray-600 mb-6">You need to be logged in to view your favorites.</p>
          <button
            onClick={() => onNavigate('login')}
            className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-3 rounded-none font-black uppercase tracking-wider hover:from-purple-700 hover:to-pink-700 transition-colors border-2 border-yellow-400"
          >
            Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-purple-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center">
            <button
              onClick={() => onNavigate('profile')}
              className="flex items-center text-white hover:text-purple-400 transition-colors mr-6"
            >
              <ArrowLeft className="h-5 w-5 mr-2" />
              Back to Profile
            </button>
            <div>
              <h1 className="text-3xl font-black text-white uppercase tracking-wider mb-2">
                My Favorites
              </h1>
              <p className="text-gray-300">Your saved sneakers collection</p>
            </div>
          </div>
          
          {favorites.length > 0 && (
            <button
              onClick={clearAllFavorites}
              className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-none font-black uppercase tracking-wider transition-colors flex items-center"
            >
              <Trash2 className="h-4 w-4 mr-2" />
              Clear All
            </button>
          )}
        </div>

        {/* Favorites Count */}
        <div className="bg-black/80 backdrop-blur-sm rounded-lg p-4 mb-8 border border-purple-500">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Heart className="h-6 w-6 text-pink-500 mr-3" />
              <span className="text-white font-bold">
                {favorites.length} favorite{favorites.length !== 1 ? 's' : ''} saved
              </span>
            </div>
            {favorites.length > 0 && (
              <button
                onClick={() => onNavigate('shop')}
                className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg font-bold uppercase tracking-wide transition-colors"
              >
                Continue Shopping
              </button>
            )}
          </div>
        </div>

        {/* Favorites Grid */}
        {favorites.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {favorites.map((product) => (
              <div key={product.id} className="relative">
                <ProductCard
                  product={product}
                  onAddToCart={onAddToCart}
                  onViewDetails={handleProductView}
                />
                {/* Remove from Favorites Button */}
                <button
                  onClick={() => removeFavorite(product.id)}
                  className="absolute top-2 right-2 p-2 bg-red-500 hover:bg-red-600 text-white rounded-full transition-colors shadow-lg z-10"
                  title="Remove from favorites"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="bg-black/60 backdrop-blur-sm rounded-lg p-8 border border-purple-500 max-w-md mx-auto">
              <Heart className="h-16 w-16 text-purple-400 mx-auto mb-4" />
              <h3 className="text-2xl font-black text-white mb-4 uppercase tracking-wide">
                No Favorites Yet
              </h3>
              <p className="text-gray-300 mb-6 font-medium">
                Start building your collection by adding sneakers to your favorites while browsing the shop.
              </p>
              <button 
                onClick={() => onNavigate('shop')}
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-3 rounded-none font-black uppercase tracking-wide hover:from-purple-700 hover:to-pink-700 transition-colors border-2 border-yellow-400"
              >
                Browse Sneakers
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FavoritesPage;