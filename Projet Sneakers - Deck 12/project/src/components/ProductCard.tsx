import React, { useState } from 'react';
import { Heart, ShoppingCart, Eye } from 'lucide-react';
import { useUser } from './UserContext';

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
  type?: string;
  isNew?: boolean;
  isSale?: boolean;
}

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onViewDetails?: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart, onViewDetails }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const { user } = useUser();

  // Check if product is in favorites on component mount
  React.useEffect(() => {
    if (user) {
      const savedFavorites = localStorage.getItem(`favorites_${user.id}`);
      if (savedFavorites) {
        const favorites = JSON.parse(savedFavorites);
        setIsLiked(favorites.some((fav: Product) => fav.id === product.id));
      }
    }
  }, [user, product.id]);

  const toggleFavorite = () => {
    if (!user) {
      alert('Please login to add favorites');
      return;
    }

    const newLikedState = !isLiked;
    setIsLiked(newLikedState);

    // Get current favorites for this user
    const savedFavorites = localStorage.getItem(`favorites_${user.id}`);
    let favorites = savedFavorites ? JSON.parse(savedFavorites) : [];

    if (newLikedState) {
      // Add to favorites
      if (!favorites.some((fav: Product) => fav.id === product.id)) {
        favorites.push(product);
      }
    } else {
      // Remove from favorites
      favorites = favorites.filter((fav: Product) => fav.id !== product.id);
    }

    localStorage.setItem(`favorites_${user.id}`, JSON.stringify(favorites));
  };
  
  // Get stock from localStorage
  const getStock = (): number => {
    const savedStock = localStorage.getItem('productStock');
    const stockData = savedStock ? JSON.parse(savedStock) : {};
    return stockData[product.id] || 50; // Default stock of 50
  };
  
  const stock = getStock();
  const isOutOfStock = stock === 0;
  const isLowStock = stock <= 10 && stock > 0;
  
  // Get the correct image based on brand
  const getProductImage = () => {
    switch (product.brand) {
      case 'Vans':
        return product.imageVans;
      case 'Nike SB':
        return product.imageNikeSB;
      case 'Adidas':
        return product.imageAdidas;
      case 'Converse':
        return product.imageConverse;
      case 'DC Shoes':
        return product.imageDCShoes;
      case 'Etnies':
        return product.imageEtnies;
      case 'Emerica':
        return product.imageEmerica;
      case 'New Balance':
        return product.imageNewBalance;
      case 'Feiyue':
        return product.imageFeiyue;
      case 'ES':
        return product.imageES;
      default:
        return product.imageVans; // fallback
    }
  };

  return (
    <div className="group relative bg-white rounded-none shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 hover:rotate-1 overflow-hidden border-2 border-transparent hover:border-purple-500">
      {/* Product Image */}
      <div className="relative aspect-square overflow-hidden bg-gray-900">
        <img
          src={getProductImage()}
          alt={product.name}
          className={`w-full h-full object-cover group-hover:scale-125 transition-transform duration-700 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          onLoad={() => setImageLoaded(true)}
        />
        
        {/* Urban overlay effect */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.isNew && (
            <span className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-3 py-1 text-xs font-black rounded-none uppercase tracking-wider transform -rotate-3">
              NEW
            </span>
          )}
          {product.isSale && (
            <span className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-3 py-1 text-xs font-black rounded-none uppercase tracking-wider transform rotate-3">
              FIRE
            </span>
          )}
        </div>

        {/* Quick Actions */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button
            onClick={toggleFavorite}
            className={`p-2 rounded-full transition-all duration-300 ${
              isLiked 
                ? 'bg-gradient-to-r from-pink-500 to-red-500 text-white' 
                : 'bg-black/80 text-white hover:bg-gradient-to-r hover:from-pink-500 hover:to-red-500'
            }`}
          >
            <Heart className="h-4 w-4" fill={isLiked ? 'currentColor' : 'none'} />
          </button>
          <button 
            onClick={() => {
              if (onViewDetails) {
                onViewDetails(product);
              }
            }}
            className="p-2 bg-black/80 text-white hover:bg-purple-600 rounded-full transition-all duration-300"
          >
            <Eye className="h-4 w-4" />
          </button>
        </div>

        {/* Add to Cart Overlay */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <button
            onClick={() => !isOutOfStock && onAddToCart(product)}
            disabled={isOutOfStock}
            className={`w-full py-3 px-4 rounded-none font-black uppercase tracking-wider transition-colors duration-300 flex items-center justify-center gap-2 border-2 ${
              isOutOfStock 
                ? 'bg-gray-500 text-gray-300 border-gray-400 cursor-not-allowed' 
                : 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700 border-yellow-400'
            }`}
          >
            <ShoppingCart className="h-4 w-4" />
            {isOutOfStock ? 'Out of Stock' : 'Cop Now'}
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4">
        <div className="text-sm text-purple-600 font-black uppercase tracking-wider mb-1">{product.category}</div>
        <h3 className="font-bold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors line-clamp-2">
          {product.name}
        </h3>
        <div className="flex items-center gap-2">
          <span className="text-lg font-black text-gray-900">${product.price}</span>
          {product.originalPrice && (
            <span className="text-sm text-gray-500 line-through">${product.originalPrice}</span>
          )}
        </div>
        
        {/* Stock Status */}
        <div className="mt-2">
          {isOutOfStock ? (
            <span className="text-xs font-bold text-red-600 bg-red-100 px-2 py-1 rounded">
              OUT OF STOCK
            </span>
          ) : isLowStock ? (
            <span className="text-xs font-bold text-yellow-600 bg-yellow-100 px-2 py-1 rounded">
              ONLY {stock} LEFT
            </span>
          ) : (
            <span className="text-xs font-bold text-green-600 bg-green-100 px-2 py-1 rounded">
              IN STOCK ({stock})
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;