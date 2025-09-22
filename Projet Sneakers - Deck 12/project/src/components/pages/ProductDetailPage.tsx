import React, { useState, useEffect } from 'react';
import { ArrowLeft, Heart, ShoppingCart, Star, Truck, RotateCcw, Shield } from 'lucide-react';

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

interface ProductDetailPageProps {
  onBack: () => void;
  onAddToCart: (product: Product, size: string) => void;
}

const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ onBack, onAddToCart }) => {
  const [product, setProduct] = useState<Product | null>(null);
  const [selectedSize, setSelectedSize] = useState('9');
  const [isLiked, setIsLiked] = useState(false);
  const [quantity, setQuantity] = useState(1);

  // Get the correct image based on brand
  const getProductImage = () => {
    if (!product) return '';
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
        return product.imageVans || ''; // fallback
    }
  };

  const sizes = ['7', '7.5', '8', '8.5', '9', '9.5', '10', '10.5', '11', '11.5', '12'];

  useEffect(() => {
    // Get product from sessionStorage or use default
    const storedProduct = sessionStorage.getItem('selectedProduct');
    if (storedProduct) {
      setProduct(JSON.parse(storedProduct));
    } else {
      // Default product if none selected
      setProduct({
        id: 1,
        name: "Street Destroyer Pro",
        price: 189,
        originalPrice: 229,
        imageVans: "https://images.pexels.com/photos/1407354/pexels-photo-1407354.jpeg?auto=compress&cs=tinysrgb&w=800",
        category: "Street",
        brand: "Vans",
        isSale: true
      });
    }
  }, []);

  const handleAddToCart = () => {
    if (product) {
      for (let i = 0; i < quantity; i++) {
        onAddToCart(product, selectedSize);
      }
    }
  };

  if (!product) {
    return <div>Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-purple-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <button
          onClick={onBack}
          className="flex items-center text-white hover:text-purple-400 transition-colors mb-8"
        >
          <ArrowLeft className="h-5 w-5 mr-2" />
          Back to Shop
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Image */}
          <div className="relative">
            <div className="aspect-square bg-white rounded-none shadow-2xl overflow-hidden border-2 border-purple-600">
              <img
                src={getProductImage()}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              
              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                {product.isNew && (
                  <span className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-3 py-1 text-sm font-black rounded-none uppercase tracking-wider transform -rotate-3">
                    NEW
                  </span>
                )}
                {product.isSale && (
                  <span className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-3 py-1 text-sm font-black rounded-none uppercase tracking-wider transform rotate-3">
                    FIRE SALE
                  </span>
                )}
              </div>

              {/* Wishlist Button */}
              <button
                onClick={() => setIsLiked(!isLiked)}
                className={`absolute top-4 right-4 p-3 rounded-full transition-all duration-300 ${
                  isLiked 
                    ? 'bg-gradient-to-r from-pink-500 to-red-500 text-white' 
                    : 'bg-black/80 text-white hover:bg-gradient-to-r hover:from-pink-500 hover:to-red-500'
                }`}
              >
                <Heart className="h-6 w-6" fill={isLiked ? 'currentColor' : 'none'} />
              </button>
            </div>
          </div>

          {/* Product Info */}
          <div className="bg-white rounded-none shadow-2xl p-8 border-2 border-purple-600">
            <div className="mb-6">
              <div className="text-sm text-purple-600 font-black uppercase tracking-wider mb-2">
                {product.category}
              </div>
              <h1 className="text-3xl font-black text-gray-900 mb-4 uppercase tracking-wide">
                {product.name}
              </h1>
              
              {/* Rating */}
              <div className="flex items-center mb-4">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <span className="ml-2 text-gray-600 font-medium">(127 reviews)</span>
              </div>

              {/* Price */}
              <div className="flex items-center gap-4 mb-6">
                <span className="text-3xl font-black text-purple-600">${product.price}</span>
                {product.originalPrice && (
                  <span className="text-xl text-gray-500 line-through">${product.originalPrice}</span>
                )}
                {product.isSale && (
                  <span className="bg-red-500 text-white px-2 py-1 text-sm font-black uppercase">
                    Save ${product.originalPrice! - product.price}
                  </span>
                )}
              </div>
            </div>

            {/* Size Selection */}
            <div className="mb-6">
              <h3 className="text-lg font-black text-gray-900 mb-3 uppercase tracking-wide">
                Size
              </h3>
              <div className="grid grid-cols-6 gap-2">
                {sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-3 px-2 border-2 font-black text-sm transition-all duration-300 ${
                      selectedSize === size
                        ? 'border-purple-600 bg-purple-600 text-white'
                        : 'border-gray-300 text-gray-700 hover:border-purple-600'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="mb-8">
              <h3 className="text-lg font-black text-gray-900 mb-3 uppercase tracking-wide">
                Quantity
              </h3>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-12 h-12 border-2 border-gray-300 hover:border-purple-600 font-black text-xl transition-colors"
                >
                  -
                </button>
                <span className="text-xl font-black w-12 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-12 h-12 border-2 border-gray-300 hover:border-purple-600 font-black text-xl transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            {/* Add to Cart */}
            <button
              onClick={handleAddToCart}
              className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 px-6 rounded-none font-black uppercase tracking-wider hover:from-purple-700 hover:to-pink-700 transition-colors duration-300 mb-6 border-2 border-yellow-400 flex items-center justify-center"
            >
              <ShoppingCart className="h-5 w-5 mr-2" />
              Add to Cart - ${(product.price * quantity).toFixed(2)}
            </button>

            {/* Features */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <div className="text-center p-4 bg-gray-50 border border-gray-200">
                <Truck className="h-6 w-6 text-purple-600 mx-auto mb-2" />
                <div className="text-sm font-black uppercase">Free Shipping</div>
                <div className="text-xs text-gray-600">Orders over $75</div>
              </div>
              <div className="text-center p-4 bg-gray-50 border border-gray-200">
                <RotateCcw className="h-6 w-6 text-purple-600 mx-auto mb-2" />
                <div className="text-sm font-black uppercase">30-Day Returns</div>
                <div className="text-xs text-gray-600">Easy returns</div>
              </div>
              <div className="text-center p-4 bg-gray-50 border border-gray-200">
                <Shield className="h-6 w-6 text-purple-600 mx-auto mb-2" />
                <div className="text-sm font-black uppercase">Authentic</div>
                <div className="text-xs text-gray-600">100% Genuine</div>
              </div>
            </div>

            {/* Description */}
            <div>
              <h3 className="text-lg font-black text-gray-900 mb-3 uppercase tracking-wide">
                Description
              </h3>
              <p className="text-gray-600 leading-relaxed font-medium">
                Ultimate street skating shoe with reinforced ollie area and impact protection. 
                Built for heavy sessions and technical tricks. Features premium suede upper, 
                vulcanized sole construction, and signature grip pattern for maximum board feel. 
                Street-tested by pro skaters worldwide.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;