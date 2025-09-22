import React, { useState } from 'react';
import { Menu, X, ShoppingCart, Search, User, ChevronDown, Package, Heart, Settings, LogOut } from 'lucide-react';
import { useUser } from './UserContext';
import SearchModal from './SearchModal';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  cartItemCount: number;
  onOpenCart: () => void;
}

const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate, cartItemCount, onOpenCart }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { user, logout } = useUser();

  const navigationItems = [
    { name: 'Home', key: 'home' },
    { name: 'Shop', key: 'shop' },
    { name: 'News', key: 'news' },
    { name: 'About Us', key: 'about' },
    { name: 'Q&A', key: 'qa' },
    { name: 'Contact', key: 'contact' }
  ];

  return (
    <header className="bg-white shadow-lg sticky top-0 z-40 border-b-2 border-purple-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <div 
              className="cursor-pointer hover:opacity-80 transition-opacity"
              onClick={() => onNavigate('home')}
            >
              <img 
                src="/Logo Deck 12 (3).png" 
                alt="Deck 12 - Skate Culture" 
                className="h-12 w-auto"
              />
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navigationItems.map((item) => (
              <button
                key={item.key}
                onClick={() => onNavigate(item.key)}
                className={`font-black uppercase tracking-wide transition-colors ${
                  currentPage === item.key
                    ? 'text-purple-600 border-b-2 border-purple-600'
                    : 'text-gray-700 hover:text-purple-600'
                }`}
              >
                {item.name}
              </button>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <button 
              onClick={() => setIsSearchOpen(true)}
              className="p-2 text-gray-600 hover:text-purple-600 transition-colors"
            >
              <Search className="h-5 w-5" />
            </button>
            
            {/* Profile Dropdown */}
            <div className="relative">
              <button 
                onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                className="flex items-center p-2 text-gray-600 hover:text-purple-600 transition-colors"
              >
                <User className="h-5 w-5" />
                <ChevronDown className="h-3 w-3 ml-1" />
              </button>
              
              {isProfileDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
                  {user ? (
                    <>
                      {/* User Info */}
                      <div className="px-4 py-2 border-b border-gray-200">
                        <p className="text-sm font-bold text-gray-900">{user.name}</p>
                        <p className="text-xs text-gray-600 capitalize">{user.role}</p>
                      </div>
                      
                      {/* Profile Link */}
                      <button 
                        onClick={() => {
                          onNavigate('profile');
                          setIsProfileDropdownOpen(false);
                        }}
                        className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center"
                      >
                        <User className="h-4 w-4 mr-3" />
                        My Profile
                      </button>
                      
                      {/* Customer Options */}
                      <button 
                        onClick={() => {
                          onNavigate('orders');
                          setIsProfileDropdownOpen(false);
                        }}
                        className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center"
                      >
                        <Package className="h-4 w-4 mr-3" />
                        My Orders
                      </button>
                      <button 
                        onClick={() => {
                          onNavigate('favorites');
                          setIsProfileDropdownOpen(false);
                        }}
                        className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center"
                      >
                        <Heart className="h-4 w-4 mr-3" />
                        Favorites
                      </button>
                      
                      {/* Salesperson & Admin Options */}
                      {(user.role === 'salesperson' || user.role === 'administrator') && (
                        <>
                          <hr className="my-2" />
                          <button 
                            onClick={() => {
                              onNavigate('product-management');
                              setIsProfileDropdownOpen(false);
                            }}
                            className="w-full text-left px-4 py-2 text-sm text-blue-600 hover:bg-blue-50 flex items-center font-bold"
                          >
                            <Package className="h-4 w-4 mr-3" />
                            Product Management
                          </button>
                          <button 
                            onClick={() => {
                              onNavigate('admin');
                              setIsProfileDropdownOpen(false);
                            }}
                            className="w-full text-left px-4 py-2 text-sm text-green-600 hover:bg-green-50 flex items-center font-bold"
                          >
                            <Package className="h-4 w-4 mr-3" />
                            Stock Management
                          </button>
                          <button 
                            onClick={() => {
                              onNavigate('orders');
                              setIsProfileDropdownOpen(false);
                            }}
                            className="w-full text-left px-4 py-2 text-sm text-green-600 hover:bg-green-50 flex items-center font-bold"
                          >
                            <Package className="h-4 w-4 mr-3" />
                            Order Management
                          </button>
                        </>
                      )}
                      
                      {/* Administrator Only Options */}
                      {user.role === 'administrator' && (
                        <>
                          <button 
                            onClick={() => {
                              onNavigate('news-management');
                              setIsProfileDropdownOpen(false);
                            }}
                            className="w-full text-left px-4 py-2 text-sm text-purple-600 hover:bg-purple-50 flex items-center font-bold"
                          >
                            <Settings className="h-4 w-4 mr-3" />
                            News Management
                          </button>
                          <button 
                            onClick={() => {
                              onNavigate('contact-management');
                              setIsProfileDropdownOpen(false);
                            }}
                            className="w-full text-left px-4 py-2 text-sm text-purple-600 hover:bg-purple-50 flex items-center font-bold"
                          >
                            <Settings className="h-4 w-4 mr-3" />
                            Contact Management
                          </button>
                          <button 
                            onClick={() => {
                              onNavigate('admin');
                              setIsProfileDropdownOpen(false);
                            }}
                            className="w-full text-left px-4 py-2 text-sm text-purple-600 hover:bg-purple-50 flex items-center font-bold"
                          >
                            <Settings className="h-4 w-4 mr-3" />
                            Admin Panel
                          </button>
                        </>
                      )}
                      
                      <hr className="my-2" />
                      <button 
                        onClick={() => {
                          logout();
                          setIsProfileDropdownOpen(false);
                          onNavigate('home');
                        }}
                        className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center"
                      >
                        <LogOut className="h-4 w-4 mr-3" />
                        Logout
                      </button>
                      <hr className="my-2" />
                      <button 
                        onClick={() => {
                          onNavigate('legal');
                          setIsProfileDropdownOpen(false);
                        }}
                        className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center"
                      >
                        <Settings className="h-4 w-4 mr-3" />
                        Legal Information
                      </button>
                    </>
                  ) : (
                    <button 
                      onClick={() => {
                        onNavigate('login');
                        setIsProfileDropdownOpen(false);
                      }}
                      className="w-full text-left px-4 py-2 text-sm text-purple-600 hover:bg-purple-50 flex items-center font-bold"
                    >
                      <User className="h-4 w-4 mr-3" />
                      Login
                    </button>
                  )}
                </div>
              )}
            </div>
            
            <button 
              onClick={onOpenCart}
              className="p-2 text-gray-600 hover:text-purple-600 transition-colors relative"
            >
              <ShoppingCart className="h-5 w-5" />
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                  {cartItemCount}
                </span>
              )}
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-4">
            <button 
              onClick={() => setIsSearchOpen(true)}
              className="p-2 text-gray-600 hover:text-purple-600 transition-colors"
            >
              <Search className="h-6 w-6" />
            </button>
            <button className="p-2 text-gray-600 hover:text-purple-600 transition-colors">
              <User className="h-6 w-6" />
            </button>
            <button 
              onClick={onOpenCart}
              className="p-2 text-gray-600 hover:text-purple-600 transition-colors relative"
            >
              <ShoppingCart className="h-6 w-6" />
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs rounded-full h-6 w-6 flex items-center justify-center font-bold">
                  {cartItemCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-gray-600 hover:text-purple-600 transition-colors"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 py-4">
            <div className="flex flex-col space-y-4">
              {navigationItems.map((item) => (
                <button
                  key={item.key}
                  onClick={() => {
                    onNavigate(item.key);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`text-left font-black uppercase tracking-wide transition-colors ${
                    currentPage === item.key
                      ? 'text-purple-600'
                      : 'text-gray-700 hover:text-purple-600'
                  }`}
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
      
      {/* Search Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onNavigateToShop={() => onNavigate('shop')}
        onViewProduct={(product) => {
          sessionStorage.setItem('selectedProduct', JSON.stringify(product));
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
    </header>
  );
};

export default Header;