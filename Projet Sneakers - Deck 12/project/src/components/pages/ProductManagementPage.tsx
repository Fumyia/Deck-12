import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Save, X, Package, Search, Filter, Eye } from 'lucide-react';
import { useUser } from '../UserContext';
import sneakersDatabase from '../../data/sneakersDatabase.json';

interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  brand?: string;
  category: string;
  type?: string;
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
  isNew?: boolean;
  isSale?: boolean;
}

interface ProductManagementPageProps {
  onNavigate: (page: string) => void;
}

const ProductManagementPage: React.FC<ProductManagementPageProps> = ({ onNavigate }) => {
  const { user } = useUser();
  const [products, setProducts] = useState<Product[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedType, setSelectedType] = useState('All');
  const [formData, setFormData] = useState({
    name: '',
    price: 0,
    originalPrice: 0,
    brand: 'Vans',
    category: 'Street',
    type: 'man',
    imageVans: '',
    imageNikeSB: '',
    imageAdidas: '',
    imageConverse: '',
    imageDCShoes: '',
    imageEtnies: '',
    imageEmerica: '',
    imageNewBalance: '',
    imageFeiyue: '',
    imageES: '',
    isNew: false,
    isSale: false
  });

  const brands = ['Vans', 'Nike SB', 'Adidas', 'Converse', 'DC Shoes', 'Etnies', 'Emerica', 'New Balance', 'Feiyue', 'ES'];
  const categories = ['Street', 'Vert', 'Tech', 'Pro Models', 'Classic'];
  const types = ['man', 'woman', 'child'];

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = () => {
    const savedProducts = localStorage.getItem('customProducts');
    if (savedProducts) {
      const customProducts = JSON.parse(savedProducts);
      setProducts([...sneakersDatabase, ...customProducts]);
    } else {
      setProducts(sneakersDatabase);
    }
  };

  const saveProducts = (updatedProducts: Product[]) => {
    // Separate original products from custom ones
    const originalIds = sneakersDatabase.map(p => p.id);
    const customProducts = updatedProducts.filter(p => !originalIds.includes(p.id));
    
    localStorage.setItem('customProducts', JSON.stringify(customProducts));
    setProducts(updatedProducts);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const productData: Product = {
      id: editingProduct?.id || Date.now(),
      ...formData,
      originalPrice: formData.originalPrice || undefined
    };

    let updatedProducts;
    if (editingProduct) {
      updatedProducts = products.map(product => 
        product.id === editingProduct.id ? productData : product
      );
    } else {
      updatedProducts = [...products, productData];
      
      // Set initial stock for new product
      const savedStock = localStorage.getItem('productStock');
      const stockData = savedStock ? JSON.parse(savedStock) : {};
      stockData[productData.id] = 50; // Default stock
      localStorage.setItem('productStock', JSON.stringify(stockData));
    }

    saveProducts(updatedProducts);
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      name: '',
      price: 0,
      originalPrice: 0,
      brand: 'Vans',
      category: 'Street',
      type: 'man',
      imageVans: '',
      imageNikeSB: '',
      imageAdidas: '',
      imageConverse: '',
      imageDCShoes: '',
      imageEtnies: '',
      imageEmerica: '',
      imageNewBalance: '',
      imageFeiyue: '',
      imageES: '',
      isNew: false,
      isSale: false
    });
    setIsEditing(false);
    setEditingProduct(null);
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      price: product.price,
      originalPrice: product.originalPrice || 0,
      brand: product.brand || 'Vans',
      category: product.category,
      type: product.type || 'man',
      imageVans: product.imageVans || '',
      imageNikeSB: product.imageNikeSB || '',
      imageAdidas: product.imageAdidas || '',
      imageConverse: product.imageConverse || '',
      imageDCShoes: product.imageDCShoes || '',
      imageEtnies: product.imageEtnies || '',
      imageEmerica: product.imageEmerica || '',
      imageNewBalance: product.imageNewBalance || '',
      imageFeiyue: product.imageFeiyue || '',
      imageES: product.imageES || '',
      isNew: product.isNew || false,
      isSale: product.isSale || false
    });
    setIsEditing(true);
  };

  const handleDelete = (id: number) => {
    // Check if it's an original product
    const isOriginalProduct = sneakersDatabase.some(p => p.id === id);
    
    if (isOriginalProduct) {
      alert('Cannot delete original products. You can only edit them or add new ones.');
      return;
    }

    if (confirm('Are you sure you want to delete this product?')) {
      const updatedProducts = products.filter(product => product.id !== id);
      saveProducts(updatedProducts);
      
      // Remove stock data
      const savedStock = localStorage.getItem('productStock');
      if (savedStock) {
        const stockData = JSON.parse(savedStock);
        delete stockData[id];
        localStorage.setItem('productStock', JSON.stringify(stockData));
      }
    }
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

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.brand?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesBrand = selectedBrand === 'All' || product.brand === selectedBrand;
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesType = selectedType === 'All' || product.type === selectedType;
    
    return matchesSearch && matchesBrand && matchesCategory && matchesType;
  });

  const allBrands = ['All', ...brands];
  const allCategories = ['All', ...categories];
  const allTypes = ['All', ...types];

  if (!user || (user.role !== 'salesperson' && user.role !== 'administrator')) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-purple-900 flex items-center justify-center">
        <div className="bg-white rounded-none shadow-2xl p-8 border-2 border-purple-600 text-center">
          <h2 className="text-2xl font-black text-gray-900 mb-4 uppercase tracking-wide">
            Access Denied
          </h2>
          <p className="text-gray-600 mb-6">Only salespersons and administrators can manage products.</p>
          <button
            onClick={() => onNavigate('home')}
            className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-3 rounded-none font-black uppercase tracking-wider hover:from-purple-700 hover:to-pink-700 transition-colors border-2 border-yellow-400"
          >
            Go Home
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
          <div>
            <h1 className="text-3xl font-black text-white uppercase tracking-wider mb-2">
              Product Management
            </h1>
            <p className="text-gray-300">Add, edit, and manage sneaker products</p>
          </div>
          <button
            onClick={() => setIsEditing(true)}
            className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-none font-black uppercase tracking-wider hover:from-purple-700 hover:to-pink-700 transition-colors border-2 border-yellow-400 flex items-center"
          >
            <Plus className="h-5 w-5 mr-2" />
            Add Product
          </button>
        </div>

        {/* Filters */}
        <div className="bg-black/80 backdrop-blur-sm rounded-lg p-4 mb-8 border border-purple-500">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div>
              <label className="block text-white font-bold mb-2 uppercase tracking-wide text-sm">Search</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search products..."
                  className="w-full pl-10 pr-4 py-2 bg-gray-800 text-white border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
            </div>
            <div>
              <label className="block text-white font-bold mb-2 uppercase tracking-wide text-sm">Brand</label>
              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="w-full px-3 py-2 bg-gray-800 text-white border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                {allBrands.map(brand => (
                  <option key={brand} value={brand}>{brand}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-white font-bold mb-2 uppercase tracking-wide text-sm">Type</label>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full px-3 py-2 bg-gray-800 text-white border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                {allTypes.map(type => (
                  <option key={type} value={type}>{type === 'All' ? 'All' : type.charAt(0).toUpperCase() + type.slice(1)}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-white font-bold mb-2 uppercase tracking-wide text-sm">Category</label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-3 py-2 bg-gray-800 text-white border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                {allCategories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>
            <div className="flex items-end">
              <p className="text-white text-sm">
                Showing {filteredProducts.length} of {products.length} products
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Product Form */}
          {isEditing && (
            <div className="lg:col-span-1">
              <div className="bg-white rounded-none shadow-2xl p-6 border-2 border-purple-600 sticky top-8">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-black text-gray-900 uppercase tracking-wide">
                    {editingProduct ? 'Edit Product' : 'Add Product'}
                  </h2>
                  <button
                    onClick={resetForm}
                    className="p-2 text-gray-600 hover:text-gray-800"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-black text-gray-700 mb-2 uppercase tracking-wide">
                      Product Name
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      className="w-full px-3 py-2 border-2 border-gray-300 rounded-none focus:outline-none focus:border-purple-600 transition-colors"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-black text-gray-700 mb-2 uppercase tracking-wide">
                        Brand
                      </label>
                      <select
                        value={formData.brand}
                        onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                        className="w-full px-3 py-2 border-2 border-gray-300 rounded-none focus:outline-none focus:border-purple-600 transition-colors"
                      >
                        {brands.map(brand => (
                          <option key={brand} value={brand}>{brand}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-black text-gray-700 mb-2 uppercase tracking-wide">
                        Category
                      </label>
                      <select
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        className="w-full px-3 py-2 border-2 border-gray-300 rounded-none focus:outline-none focus:border-purple-600 transition-colors"
                      >
                        {categories.map(category => (
                          <option key={category} value={category}>{category}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-black text-gray-700 mb-2 uppercase tracking-wide">
                        Type
                      </label>
                      <select
                        value={formData.type}
                        onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                        className="w-full px-3 py-2 border-2 border-gray-300 rounded-none focus:outline-none focus:border-purple-600 transition-colors"
                      >
                        {types.map(type => (
                          <option key={type} value={type}>{type.charAt(0).toUpperCase() + type.slice(1)}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-black text-gray-700 mb-2 uppercase tracking-wide">
                        Price ($)
                      </label>
                      <input
                        type="number"
                        value={formData.price}
                        onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) || 0 })}
                        required
                        min="0"
                        step="0.01"
                        className="w-full px-3 py-2 border-2 border-gray-300 rounded-none focus:outline-none focus:border-purple-600 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-black text-gray-700 mb-2 uppercase tracking-wide">
                        Original Price ($)
                      </label>
                      <input
                        type="number"
                        value={formData.originalPrice}
                        onChange={(e) => setFormData({ ...formData, originalPrice: parseFloat(e.target.value) || 0 })}
                        min="0"
                        step="0.01"
                        className="w-full px-3 py-2 border-2 border-gray-300 rounded-none focus:outline-none focus:border-purple-600 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-black text-gray-700 mb-2 uppercase tracking-wide">
                      Image URL for {formData.brand}
                    </label>
                    <input
                      type="url"
                      value={formData[`image${formData.brand.replace(' ', '')}`] || ''}
                      onChange={(e) => setFormData({ 
                        ...formData, 
                        [`image${formData.brand.replace(' ', '')}`]: e.target.value 
                      })}
                      className="w-full px-3 py-2 border-2 border-gray-300 rounded-none focus:outline-none focus:border-purple-600 transition-colors"
                      placeholder="https://example.com/image.jpg"
                    />
                  </div>

                  <div className="space-y-3">
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={formData.isNew}
                        onChange={(e) => setFormData({ ...formData, isNew: e.target.checked })}
                        className="mr-2 h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                      />
                      <span className="text-sm font-bold text-gray-700">New Product</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={formData.isSale}
                        onChange={(e) => setFormData({ ...formData, isSale: e.target.checked })}
                        className="mr-2 h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                      />
                      <span className="text-sm font-bold text-gray-700">On Sale</span>
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 px-4 rounded-none font-black uppercase tracking-wider hover:from-purple-700 hover:to-pink-700 transition-colors border-2 border-yellow-400 flex items-center justify-center"
                  >
                    <Save className="h-4 w-4 mr-2" />
                    {editingProduct ? 'Update Product' : 'Add Product'}
                  </button>
                </form>
              </div>
            </div>
          )}

          {/* Products List */}
          <div className={isEditing ? 'lg:col-span-2' : 'lg:col-span-3'}>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredProducts.map((product) => {
                const isOriginalProduct = sneakersDatabase.some(p => p.id === product.id);
                return (
                  <div key={product.id} className="bg-white rounded-none shadow-lg border-2 border-purple-600 overflow-hidden">
                    <div className="relative">
                      <img
                        src={getProductImage(product)}
                        alt={product.name}
                        className="w-full h-48 object-cover"
                      />
                      <div className="absolute top-2 left-2 flex flex-col gap-1">
                        {product.isNew && (
                          <span className="bg-yellow-500 text-black px-2 py-1 text-xs font-black uppercase">
                            NEW
                          </span>
                        )}
                        {product.isSale && (
                          <span className="bg-red-500 text-white px-2 py-1 text-xs font-black uppercase">
                            SALE
                          </span>
                        )}
                        {isOriginalProduct && (
                          <span className="bg-blue-500 text-white px-2 py-1 text-xs font-black uppercase">
                            ORIGINAL
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-bold text-purple-600 uppercase">{product.category}</span>
                        <span className="text-sm font-bold text-gray-600">{product.brand}</span>
                      </div>
                      <h3 className="font-black text-gray-900 mb-2 line-clamp-2">{product.name}</h3>
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2">
                          <span className="text-lg font-black text-purple-600">${product.price}</span>
                          {product.originalPrice && (
                            <span className="text-sm text-gray-500 line-through">${product.originalPrice}</span>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <button
                          onClick={() => handleEdit(product)}
                          className="flex items-center bg-blue-600 text-white px-3 py-2 rounded-none font-bold text-sm hover:bg-blue-700 transition-colors"
                        >
                          <Edit className="h-4 w-4 mr-1" />
                          Edit
                        </button>
                        {!isOriginalProduct && (
                          <button
                            onClick={() => handleDelete(product.id)}
                            className="flex items-center bg-red-600 text-white px-3 py-2 rounded-none font-bold text-sm hover:bg-red-700 transition-colors"
                          >
                            <Trash2 className="h-4 w-4 mr-1" />
                            Delete
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {filteredProducts.length === 0 && (
              <div className="text-center py-16">
                <div className="bg-black/60 backdrop-blur-sm rounded-lg p-8 border border-purple-500 max-w-md mx-auto">
                  <Package className="h-16 w-16 text-purple-400 mx-auto mb-4" />
                  <h3 className="text-2xl font-black text-white mb-4 uppercase tracking-wide">No Products Found</h3>
                  <p className="text-gray-300 mb-6 font-medium">
                    No products match your current filters.
                  </p>
                  <button 
                    onClick={() => setIsEditing(true)}
                    className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-3 rounded-none font-black uppercase tracking-wide hover:from-purple-700 hover:to-pink-700 transition-colors border-2 border-yellow-400"
                  >
                    Add First Product
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductManagementPage;