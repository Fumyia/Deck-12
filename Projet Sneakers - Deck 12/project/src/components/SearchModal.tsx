import React, { useState, useEffect } from 'react';
import { Search, X, ArrowRight } from 'lucide-react';
import sneakersDatabase from '../data/sneakersDatabase.json';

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

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateToShop: () => void;
  onViewProduct: (product: Product) => void;
}

const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose, onNavigateToShop, onViewProduct }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState<Product[]>([]);
  const [allProducts, setAllProducts] = useState<Product[]>([]);

  useEffect(() => {
    // Load all products (original + custom)
    const savedProducts = localStorage.getItem('customProducts');
    if (savedProducts) {
      const customProducts = JSON.parse(savedProducts);
      setAllProducts([...sneakersDatabase, ...customProducts]);
    } else {
      setAllProducts(sneakersDatabase);
    }
  }, []);

  useEffect(() => {
    if (searchTerm.trim() === '') {
      setSearchResults([]);
      return;
    }

    const filtered = allProducts.filter(product =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.brand?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category.toLowerCase().includes(searchTerm.toLowerCase())
    ).slice(0, 8); // Limit to 8 results

    setSearchResults(filtered);
  }, [searchTerm, allProducts]);

  const getProductImage = (product: Product) => {
    switch (product.brand) {
      case 'Vans': return product.imageVans;
      case 'Nike SB': return product.imageNikeSB;
      case 'Adidas': return product.imageAdidas;
      case 'Converse': return product.imageConverse;
      case 'DC Shoes': return product.imageDCShoes;
      case 'Etnies': return product.imageEtnies;
      case 'Emerica': return product.imageEmerica;
      case 'New Balance': return product.imageNewBalance;
      case 'Feiyue': return product.imageFeiyue;
      case 'ES': return product.imageES;
      default: return product.imageVans;
    }
  };

  const handleProductClick = (product: Product) => {
    onViewProduct(product);
    onClose();
    setSearchTerm('');
  };

  const handleViewAllResults = () => {
    onNavigateToShop();
    onClose();
    setSearchTerm('');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose}></div>
      
      {/* Search Modal */}
      <div className="relative bg-white rounded-lg shadow-2xl border-2 border-purple-600 w-full max-w-2xl mx-4">
        {/* Header */}
        <div className="flex items-center p-6 border-b border-gray-200">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search sneakers, brands, categories..."
              className="w-full pl-10 pr-4 py-3 border-2 border-gray-300 rounded-none focus:outline-none focus:border-purple-600 transition-colors font-medium text-lg"
              autoFocus
            />
          </div>
          <button
            onClick={onClose}
            className="ml-4 p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="h-6 w-6 text-gray-500" />
          </button>
        </div>

        {/* Search Results */}
        <div className="max-h-96 overflow-y-auto">
          {searchTerm.trim() === '' ? (
            <div className="p-8 text-center">
              <Search className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-black text-gray-900 mb-2 uppercase tracking-wide">
                Search Sneakers
              </h3>
              <p className="text-gray-600 font-medium">
                Start typing to find your perfect kicks
              </p>
            </div>
          ) : searchResults.length === 0 ? (
            <div className="p-8 text-center">
              <div className="text-6xl mb-4">😔</div>
              <h3 className="text-xl font-black text-gray-900 mb-2 uppercase tracking-wide">
                No Results Found
              </h3>
              <p className="text-gray-600 font-medium mb-4">
                No sneakers match "{searchTerm}"
              </p>
              <button
                onClick={handleViewAllResults}
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-none font-black uppercase tracking-wide hover:from-purple-700 hover:to-pink-700 transition-colors border-2 border-yellow-400"
              >
                Browse All Products
              </button>
            </div>
          ) : (
            <div className="p-4">
              <div className="space-y-3">
                {searchResults.map((product) => (
                  <div
                    key={product.id}
                    onClick={() => handleProductClick(product)}
                    className="flex items-center p-3 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors group"
                  >
                    <img
                      src={getProductImage(product)}
                      alt={product.name}
                      className="w-16 h-16 object-cover rounded-lg mr-4"
                    />
                    <div className="flex-1">
                      <h4 className="font-black text-gray-900 group-hover:text-purple-600 transition-colors">
                        {product.name}
                      </h4>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-sm font-bold text-purple-600">{product.category}</span>
                        {product.brand && (
                          <>
                            <span className="text-gray-400">•</span>
                            <span className="text-sm text-gray-600">{product.brand}</span>
                          </>
                        )}
                        {product.type && (
                          <>
                            <span className="text-gray-400">•</span>
                            <span className="text-sm text-gray-600 capitalize">{product.type}</span>
                          </>
                        )}
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="font-black text-gray-900">${product.price}</span>
                        {product.originalPrice && (
                          <span className="text-sm text-gray-500 line-through">${product.originalPrice}</span>
                        )}
                        {product.isNew && (
                          <span className="bg-yellow-100 text-yellow-800 px-2 py-1 text-xs font-black uppercase rounded">
                            NEW
                          </span>
                        )}
                        {product.isSale && (
                          <span className="bg-red-100 text-red-800 px-2 py-1 text-xs font-black uppercase rounded">
                            SALE
                          </span>
                        )}
                      </div>
                    </div>
                    <ArrowRight className="h-5 w-5 text-gray-400 group-hover:text-purple-600 transition-colors" />
                  </div>
                ))}
              </div>

              {/* View All Results */}
              <div className="mt-4 pt-4 border-t border-gray-200">
                <button
                  onClick={handleViewAllResults}
                  className="w-full bg-gray-900 text-white py-3 px-4 rounded-none font-black uppercase tracking-wide hover:bg-gray-800 transition-colors flex items-center justify-center"
                >
                  <Search className="h-4 w-4 mr-2" />
                  View All Results in Shop
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchModal;