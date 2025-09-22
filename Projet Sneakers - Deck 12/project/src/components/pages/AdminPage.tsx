import React, { useState, useEffect } from 'react';
import { Package, Edit, Save, X, Plus, Minus, Search, Filter } from 'lucide-react';
import sneakersDatabase from '../../data/sneakersDatabase.json';

interface Product {
  id: number;
  name: string;
  price: number;
  brand?: string;
  category: string;
  stock?: number;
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
}

interface AdminPageProps {
  onBack: () => void;
}

const AdminPage: React.FC<AdminPageProps> = ({ onBack }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editStock, setEditStock] = useState<number>(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [lowStockOnly, setLowStockOnly] = useState(false);

  useEffect(() => {
    // Initialize products with stock from localStorage or default to 50
    const savedStock = localStorage.getItem('productStock');
    const stockData = savedStock ? JSON.parse(savedStock) : {};
    
    const productsWithStock = sneakersDatabase.map(product => ({
      ...product,
      stock: stockData[product.id] || 50 // Default stock of 50
    }));
    
    setProducts(productsWithStock);
  }, []);

  const saveStock = (productId: number, newStock: number) => {
    const savedStock = localStorage.getItem('productStock');
    const stockData = savedStock ? JSON.parse(savedStock) : {};
    stockData[productId] = newStock;
    localStorage.setItem('productStock', JSON.stringify(stockData));
    
    setProducts(prev => prev.map(p => 
      p.id === productId ? { ...p, stock: newStock } : p
    ));
  };

  const handleStockUpdate = (productId: number, newStock: number) => {
    const validStock = Math.max(0, Math.min(2000, newStock));
    saveStock(productId, validStock);
    setEditingId(null);
  };

  const handleQuickAdjust = (productId: number, adjustment: number) => {
    const product = products.find(p => p.id === productId);
    if (product) {
      const newStock = Math.max(0, Math.min(2000, (product.stock || 0) + adjustment));
      saveStock(productId, newStock);
    }
  };

  const brands = ['All', ...new Set(products.map(p => p.brand).filter(Boolean))];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.brand?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesBrand = selectedBrand === 'All' || product.brand === selectedBrand;
    const matchesLowStock = !lowStockOnly || (product.stock || 0) <= 10;
    
    return matchesSearch && matchesBrand && matchesLowStock;
  });

  const getStockStatus = (stock: number) => {
    if (stock === 0) return { color: 'text-red-600 bg-red-100', label: 'Out of Stock' };
    if (stock <= 5) return { color: 'text-red-600 bg-red-50', label: 'Critical' };
    if (stock <= 10) return { color: 'text-yellow-600 bg-yellow-50', label: 'Low Stock' };
    if (stock <= 25) return { color: 'text-blue-600 bg-blue-50', label: 'Medium' };
    return { color: 'text-green-600 bg-green-50', label: 'In Stock' };
  };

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

  const totalProducts = products.length;
  const lowStockCount = products.filter(p => (p.stock || 0) <= 10).length;
  const outOfStockCount = products.filter(p => (p.stock || 0) === 0).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-purple-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-black text-white uppercase tracking-wider mb-2">
              Stock Management
            </h1>
            <p className="text-gray-300">Manage inventory for Deck 12 products</p>
          </div>
          <button
            onClick={onBack}
            className="bg-gray-700 hover:bg-gray-600 text-white px-6 py-3 rounded-lg font-bold transition-colors"
          >
            Back to Site
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg p-6 shadow-lg">
            <div className="flex items-center">
              <Package className="h-8 w-8 text-blue-600 mr-3" />
              <div>
                <p className="text-sm font-medium text-gray-600">Total Products</p>
                <p className="text-2xl font-bold text-gray-900">{totalProducts}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-lg">
            <div className="flex items-center">
              <Package className="h-8 w-8 text-green-600 mr-3" />
              <div>
                <p className="text-sm font-medium text-gray-600">In Stock</p>
                <p className="text-2xl font-bold text-gray-900">{totalProducts - outOfStockCount}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-lg">
            <div className="flex items-center">
              <Package className="h-8 w-8 text-yellow-600 mr-3" />
              <div>
                <p className="text-sm font-medium text-gray-600">Low Stock</p>
                <p className="text-2xl font-bold text-gray-900">{lowStockCount}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-lg">
            <div className="flex items-center">
              <Package className="h-8 w-8 text-red-600 mr-3" />
              <div>
                <p className="text-sm font-medium text-gray-600">Out of Stock</p>
                <p className="text-2xl font-bold text-gray-900">{outOfStockCount}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg p-6 shadow-lg mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Search Products</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search by name or brand..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Filter by Brand</label>
              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                {brands.map(brand => (
                  <option key={brand} value={brand}>{brand}</option>
                ))}
              </select>
            </div>
            <div className="flex items-end">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={lowStockOnly}
                  onChange={(e) => setLowStockOnly(e.target.checked)}
                  className="mr-2 h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                />
                <span className="text-sm font-medium text-gray-700">Low Stock Only</span>
              </label>
            </div>
            <div className="flex items-end">
              <p className="text-sm text-gray-600">
                Showing {filteredProducts.length} of {totalProducts} products
              </p>
            </div>
          </div>
        </div>

        {/* Products Table */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Product
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Brand
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Price
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Stock
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredProducts.map((product) => {
                  const stockStatus = getStockStatus(product.stock || 0);
                  return (
                    <tr key={product.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <img
                            src={getProductImage(product)}
                            alt={product.name}
                            className="h-12 w-12 rounded-lg object-cover mr-4"
                          />
                          <div>
                            <div className="text-sm font-medium text-gray-900">{product.name}</div>
                            <div className="text-sm text-gray-500">{product.category}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {product.brand || 'N/A'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        ${product.price}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {editingId === product.id ? (
                          <div className="flex items-center space-x-2">
                            <input
                              type="number"
                              value={editStock}
                              onChange={(e) => setEditStock(parseInt(e.target.value) || 0)}
                              min="0"
                              max="2000"
                              className="w-20 px-2 py-1 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-purple-500"
                            />
                            <button
                              onClick={() => handleStockUpdate(product.id, editStock)}
                              className="text-green-600 hover:text-green-800"
                            >
                              <Save className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => setEditingId(null)}
                              className="text-gray-600 hover:text-gray-800"
                            >
                              <X className="h-4 w-4" />
                            </button>
                          </div>
                        ) : (
                          <div className="flex items-center space-x-2">
                            <span className="text-sm font-medium">{product.stock}</span>
                            <button
                              onClick={() => {
                                setEditingId(product.id);
                                setEditStock(product.stock || 0);
                              }}
                              className="text-blue-600 hover:text-blue-800"
                            >
                              <Edit className="h-4 w-4" />
                            </button>
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${stockStatus.color}`}>
                          {stockStatus.label}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => handleQuickAdjust(product.id, -10)}
                            className="bg-red-100 text-red-600 hover:bg-red-200 px-2 py-1 rounded text-xs font-bold"
                            title="Remove 10"
                          >
                            -10
                          </button>
                          <button
                            onClick={() => handleQuickAdjust(product.id, -1)}
                            className="bg-gray-100 text-gray-600 hover:bg-gray-200 px-2 py-1 rounded text-xs"
                            title="Remove 1"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <button
                            onClick={() => handleQuickAdjust(product.id, 1)}
                            className="bg-gray-100 text-gray-600 hover:bg-gray-200 px-2 py-1 rounded text-xs"
                            title="Add 1"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                          <button
                            onClick={() => handleQuickAdjust(product.id, 10)}
                            className="bg-green-100 text-green-600 hover:bg-green-200 px-2 py-1 rounded text-xs font-bold"
                            title="Add 10"
                          >
                            +10
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPage;