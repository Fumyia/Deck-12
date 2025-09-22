import React, { useState, useMemo, useEffect } from 'react';
import ProductCard from '../ProductCard';
import { Filter, Grid, List, X, ChevronDown } from 'lucide-react';
import sneakersDatabase from '../../data/sneakersDatabase.json';

interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  brand?: string;
  sizes?: string[];
  colors?: string[];
  type?: string;
  isNew?: boolean;
  isSale?: boolean;
  stock?: number;
}

interface ShopPageProps {
  onAddToCart: (product: Product) => void;
}

const ShopPage: React.FC<ShopPageProps> = ({ onAddToCart }) => {
  const [selectedBrand, setSelectedBrand] = useState<string>('All');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedType, setSelectedType] = useState<string>('All');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 500]);
  const [sortBy, setSortBy] = useState<string>('name');
  const [showOnSale, setShowOnSale] = useState<boolean>(false);
  const [showNewOnly, setShowNewOnly] = useState<boolean>(false);
  const [isFilterOpen, setIsFilterOpen] = useState<boolean>(false);

  const products: Product[] = sneakersDatabase;

  // Load custom products from localStorage
  const [allProducts, setAllProducts] = useState<Product[]>([]);

  useEffect(() => {
    const savedProducts = localStorage.getItem('customProducts');
    if (savedProducts) {
      const customProducts = JSON.parse(savedProducts);
      setAllProducts([...sneakersDatabase, ...customProducts]);
    } else {
      setAllProducts(sneakersDatabase);
    }
  }, []);

  // Get stock data from localStorage
  const getProductStock = (productId: number): number => {
    const savedStock = localStorage.getItem('productStock');
    const stockData = savedStock ? JSON.parse(savedStock) : {};
    return stockData[productId] || 50; // Default stock of 50
  };

  // Get unique brands and categories
  const brands = useMemo(() => {
    const uniqueBrands = [...new Set(allProducts.map(p => p.brand).filter(Boolean))];
    return ['All', ...uniqueBrands.sort()];
  }, [allProducts]);

  const categories = useMemo(() => {
    const uniqueCategories = [...new Set(allProducts.map(p => p.category))];
    return ['All', ...uniqueCategories.sort()];
  }, [allProducts]);

  const types = useMemo(() => {
    const uniqueTypes = [...new Set(allProducts.map(p => p.type).filter(Boolean))];
    return ['All', ...uniqueTypes.sort()];
  }, [allProducts]);
  // Get price range
  const maxPrice = useMemo(() => {
    return Math.max(...allProducts.map(p => p.price));
  }, [allProducts]);

  // Filter and sort products
  const filteredAndSortedProducts = useMemo(() => {
    let filtered = allProducts.filter(product => {
      // Brand filter
      if (selectedBrand !== 'All' && product.brand !== selectedBrand) {
        return false;
      }

      // Category filter
      if (selectedCategory !== 'All' && product.category !== selectedCategory) {
        return false;
      }

      // Type filter
      if (selectedType !== 'All' && product.type !== selectedType) {
        return false;
      }
      // Price range filter
      if (product.price < priceRange[0] || product.price > priceRange[1]) {
        return false;
      }

      // Sale filter
      if (showOnSale && !product.isSale) {
        return false;
      }

      // New only filter
      if (showNewOnly && !product.isNew) {
        return false;
      }

      return true;
    });

    // Sort products
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'name':
          return a.name.localeCompare(b.name);
        case 'newest':
          return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
        case 'sale':
          return (b.isSale ? 1 : 0) - (a.isSale ? 1 : 0);
        default:
          return 0;
      }
    });

    return filtered;
  }, [allProducts, selectedBrand, selectedCategory, selectedType, priceRange, sortBy, showOnSale, showNewOnly]);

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

  const clearAllFilters = () => {
    setSelectedBrand('All');
    setSelectedCategory('All');
    setSelectedType('All');
    setPriceRange([0, maxPrice]);
    setShowOnSale(false);
    setShowNewOnly(false);
    setSortBy('name');
  };

  const activeFiltersCount = [
    selectedBrand !== 'All',
    selectedCategory !== 'All',
    selectedType !== 'All',
    priceRange[0] !== 0 || priceRange[1] !== maxPrice,
    showOnSale,
    showNewOnly
  ].filter(Boolean).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-purple-900 py-8 relative overflow-hidden">
      {/* Urban background elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 text-9xl font-black text-purple-600 transform -rotate-12">SHOP</div>
        <div className="absolute bottom-20 right-20 text-6xl font-black text-yellow-400 transform rotate-12">HEAT</div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-black text-white mb-4 uppercase tracking-wider">
            Street Heat
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Collection</span>
          </h1>
          <p className="text-lg text-gray-300 font-medium">Discover kicks that perform on the streets and look fresh doing it</p>
        </div>

        {/* Filter and Sort Bar */}
        <div className="bg-black/80 backdrop-blur-sm rounded-lg p-4 mb-8 border border-purple-500">
          <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
            {/* Filter Toggle */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => setIsFilterOpen(!isFilterOpen)}
                className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg font-bold uppercase tracking-wide transition-colors"
              >
                <Filter className="h-4 w-4" />
                Filters
                {activeFiltersCount > 0 && (
                  <span className="bg-yellow-400 text-black rounded-full px-2 py-1 text-xs font-black">
                    {activeFiltersCount}
                  </span>
                )}
              </button>
              
              {activeFiltersCount > 0 && (
                <button
                  onClick={clearAllFilters}
                  className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded-lg font-bold text-sm transition-colors"
                >
                  <X className="h-4 w-4" />
                  Clear All
                </button>
              )}
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-4">
              <span className="text-white font-bold">Sort by:</span>
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-gray-800 text-white border border-purple-500 rounded-lg px-4 py-2 pr-8 focus:outline-none focus:ring-2 focus:ring-purple-500 font-medium appearance-none cursor-pointer"
                >
                  <option value="name">Name (A-Z)</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="newest">Newest First</option>
                  <option value="sale">On Sale</option>
                </select>
                <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Expandable Filters */}
          {isFilterOpen && (
            <div className="mt-6 pt-6 border-t border-gray-700">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
                {/* Brand Filter */}
                <div>
                  <label className="block text-white font-bold mb-2 uppercase tracking-wide">Brand</label>
                  <select
                    value={selectedBrand}
                    onChange={(e) => setSelectedBrand(e.target.value)}
                    className="w-full bg-gray-800 text-white border border-gray-600 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  >
                    {brands.map((brand) => (
                      <option key={brand} value={brand}>{brand}</option>
                    ))}
                  </select>
                </div>

                {/* Category Filter */}
                <div>
                  <label className="block text-white font-bold mb-2 uppercase tracking-wide">Category</label>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full bg-gray-800 text-white border border-gray-600 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  >
                    {categories.map((category) => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                </div>

                {/* Type Filter */}
                <div>
                  <label className="block text-white font-bold mb-2 uppercase tracking-wide">Type</label>
                  <select
                    value={selectedType}
                    onChange={(e) => setSelectedType(e.target.value)}
                    className="w-full px-3 py-2 bg-gray-800 text-white border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  >
                    {types.map((type) => (
                      <option key={type} value={type}>{type === 'All' ? 'All' : type.charAt(0).toUpperCase() + type.slice(1)}</option>
                    ))}
                  </select>
                </div>

                {/* Price Range */}
                <div>
                  <label className="block text-white font-bold mb-2 uppercase tracking-wide">
                    Price Range: ${priceRange[0]} - ${priceRange[1]}
                  </label>
                  <div className="space-y-2">
                    <input
                      type="range"
                      min="0"
                      max={maxPrice}
                      value={priceRange[0]}
                      onChange={(e) => setPriceRange([parseInt(e.target.value), priceRange[1]])}
                      className="w-full accent-purple-500"
                    />
                    <input
                      type="range"
                      min="0"
                      max={maxPrice}
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                      className="w-full accent-purple-500"
                    />
                  </div>
                </div>

                {/* Special Filters */}
                <div>
                  <label className="block text-white font-bold mb-2 uppercase tracking-wide">Special</label>
                  <div className="space-y-2">
                    <label className="flex items-center text-white">
                      <input
                        type="checkbox"
                        checked={showOnSale}
                        onChange={(e) => setShowOnSale(e.target.checked)}
                        className="mr-2 accent-purple-500"
                      />
                      On Sale Only
                    </label>
                    <label className="flex items-center text-white">
                      <input
                        type="checkbox"
                        checked={showNewOnly}
                        onChange={(e) => setShowNewOnly(e.target.checked)}
                        className="mr-2 accent-purple-500"
                      />
                      New Arrivals Only
                    </label>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Results Summary */}
        <div className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <p className="text-white font-medium">
              Showing <span className="font-black text-purple-400">{filteredAndSortedProducts.length}</span> of <span className="font-black text-purple-400">{allProducts.length}</span> sneakers
            </p>
            {activeFiltersCount > 0 && (
              <p className="text-gray-300 text-sm mt-1">
                {activeFiltersCount} filter{activeFiltersCount > 1 ? 's' : ''} applied
              </p>
            )}
          </div>
        </div>

        {/* Product Grid */}
        {filteredAndSortedProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredAndSortedProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={(product) => onAddToCart(product)}
                onViewDetails={handleProductView}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="bg-black/60 backdrop-blur-sm rounded-lg p-8 border border-purple-500 max-w-md mx-auto">
              <h3 className="text-2xl font-black text-white mb-4 uppercase tracking-wide">No Kicks Found</h3>
              <p className="text-gray-300 mb-6 font-medium">
                No sneakers match your current filters. Try adjusting your search criteria.
              </p>
              <button 
                onClick={clearAllFilters}
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-3 rounded-lg font-black uppercase tracking-wide hover:from-purple-700 hover:to-pink-700 transition-colors border-2 border-yellow-400"
              >
                Clear All Filters
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ShopPage;