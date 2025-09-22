import React, { useState, useEffect } from 'react';
import { UserProvider } from './components/UserContext';
import Header from './components/Header';
import Footer from './components/Footer';
import CartDropdown from './components/CartDropdown';
import CookieConsent from './components/CookieConsent';
import HomePage from './components/pages/HomePage';
import ShopPage from './components/pages/ShopPage';
import AboutPage from './components/pages/AboutPage';
import NewsPage from './components/pages/NewsPage';
import ContactPage from './components/pages/ContactPage';
import QAPage from './components/pages/QAPage';
import CartPage from './components/pages/CartPage';
import CheckoutPage from './components/pages/CheckoutPage';
import SuccessPage from './components/pages/SuccessPage';
import ProductDetailPage from './components/pages/ProductDetailPage';
import AdminPage from './components/pages/AdminPage';
import LoginPage from './components/pages/LoginPage';
import ProfilePage from './components/pages/ProfilePage';
import OrdersPage from './components/pages/OrdersPage';
import NewsManagementPage from './components/pages/NewsManagementPage';
import ContactManagementPage from './components/pages/ContactManagementPage';
import ProductManagementPage from './components/pages/ProductManagementPage';
import FavoritesPage from './components/pages/FavoritesPage';
import LegalPage from './components/pages/LegalPage';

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

interface CartItem extends Product {
  quantity: number;
  size: string;
}

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Handle URL hash changes for product detail page
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1);
      if (hash === 'product') {
        setCurrentPage('product');
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange(); // Check initial hash

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleAddToCart = (product: Product, size: string = '9') => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id && item.size === size);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id && item.size === size
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { ...product, quantity: 1, size }];
    });
  };

  const handleUpdateQuantity = (id: string, quantity: number) => {
    if (quantity === 0) {
      handleRemoveItem(id);
      return;
    }
    setCart(prevCart =>
      prevCart.map(item =>
        item.id.toString() === id ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveItem = (id: string) => {
    setCart(prevCart => prevCart.filter(item => item.id.toString() !== id));
  };

  const getTotalCartItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  const convertCartItems = (cart: CartItem[]) => {
    return cart.map(item => ({
      id: item.id.toString(),
      name: item.name,
      price: item.price,
      quantity: item.quantity,
      size: item.size,
      imageVans: item.imageVans,
      imageNikeSB: item.imageNikeSB,
      imageAdidas: item.imageAdidas,
      imageConverse: item.imageConverse,
      imageDCShoes: item.imageDCShoes,
      imageEtnies: item.imageEtnies,
      imageEmerica: item.imageEmerica,
      imageNewBalance: item.imageNewBalance,
      imageFeiyue: item.imageFeiyue,
      imageES: item.imageES,
      brand: item.brand
    }));
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={setCurrentPage} onAddToCart={handleAddToCart} />;
      case 'shop':
        return <ShopPage onAddToCart={handleAddToCart} />;
      case 'about':
        return <AboutPage />;
      case 'news':
        return <NewsPage />;
      case 'qa':
        return <QAPage />;
      case 'contact':
        return <ContactPage />;
      case 'cart':
        return (
          <CartPage
            cartItems={convertCartItems(cart)}
            onBack={() => setCurrentPage('home')}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onCheckout={() => setCurrentPage('checkout')}
          />
        );
      case 'checkout':
        return (
          <CheckoutPage
            cartItems={convertCartItems(cart)}
            onBack={() => setCurrentPage('cart')}
          />
        );
      case 'success':
        return <SuccessPage onNavigate={setCurrentPage} />;
      case 'product':
        return (
          <ProductDetailPage
            onBack={() => setCurrentPage('shop')}
            onAddToCart={handleAddToCart}
          />
        );
      case 'admin':
        return <AdminPage onBack={() => setCurrentPage('home')} />;
      case 'login':
        return <LoginPage onNavigate={setCurrentPage} />;
      case 'profile':
        return <ProfilePage onNavigate={setCurrentPage} />;
      case 'orders':
        return <OrdersPage onNavigate={setCurrentPage} />;
      case 'news-management':
        return <NewsManagementPage onNavigate={setCurrentPage} />;
      case 'contact-management':
        return <ContactManagementPage onNavigate={setCurrentPage} />;
      case 'product-management':
        return <ProductManagementPage onNavigate={setCurrentPage} />;
      case 'favorites':
        return <FavoritesPage onNavigate={setCurrentPage} onAddToCart={handleAddToCart} />;
      case 'legal':
        return <LegalPage />;
      default:
        return <HomePage onNavigate={setCurrentPage} onAddToCart={handleAddToCart} />;
    }
  };

  return (
    <UserProvider>
      <div className="min-h-screen bg-white">
        <Header 
          currentPage={currentPage} 
          onNavigate={setCurrentPage}
          cartItemCount={getTotalCartItems()}
          onOpenCart={() => setIsCartOpen(true)}
        />
        <CartDropdown
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          items={convertCartItems(cart)}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onViewCart={() => {
            setIsCartOpen(false);
            setCurrentPage('cart');
          }}
          onCheckout={() => {
            setIsCartOpen(false);
            setCurrentPage('checkout');
          }}
        />
        <main>
          {renderCurrentPage()}
        </main>
        <CookieConsent />
        {currentPage !== 'checkout' && currentPage !== 'success' && currentPage !== 'login' && <Footer onNavigate={setCurrentPage} />}
      </div>
    </UserProvider>
  );
}

export default App;