import React from 'react';
import { X, Plus, Minus, ShoppingBag } from 'lucide-react';

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  size: string;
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
  brand?: string;
}

interface CartDropdownProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, quantity: number) => void;
  onRemoveItem: (id: string) => void;
  onViewCart: () => void;
  onCheckout: () => void;
}

const CartDropdown: React.FC<CartDropdownProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onViewCart,
  onCheckout
}) => {
  const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  
  // Get the correct image based on brand
  const getItemImage = (item: CartItem) => {
    switch (item.brand) {
      case 'Vans':
        return item.imageVans;
      case 'Nike SB':
        return item.imageNikeSB;
      case 'Adidas':
        return item.imageAdidas;
      case 'Converse':
        return item.imageConverse;
      case 'DC Shoes':
        return item.imageDCShoes;
      case 'Etnies':
        return item.imageEtnies;
      case 'Emerica':
        return item.imageEmerica;
      case 'New Balance':
        return item.imageNewBalance;
      case 'Feiyue':
        return item.imageFeiyue;
      case 'ES':
        return item.imageES;
      default:
        return item.imageVans; // fallback
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/50" onClick={onClose}></div>
      <div className="absolute right-4 top-20 w-96 bg-white rounded-lg shadow-2xl border border-gray-200 max-h-[80vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h3 className="text-lg font-black uppercase tracking-wide">Shopping Cart</h3>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-4">
          {items.length === 0 ? (
            <div className="text-center py-8">
              <ShoppingBag className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500 font-medium">Your cart is empty</p>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div key={`${item.id}-${item.size}`} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  <img
                    src={getItemImage(item)}
                    alt={item.name}
                    className="w-16 h-16 object-cover rounded-lg"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-sm text-gray-900 truncate">{item.name}</h4>
                    <p className="text-sm text-gray-600">Size: {item.size}</p>
                    <p className="text-sm font-bold text-purple-600">${item.price}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => onUpdateQuantity(item.id, Math.max(0, item.quantity - 1))}
                      className="p-1 hover:bg-gray-200 rounded-full transition-colors"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-8 text-center font-bold">{item.quantity}</span>
                    <button
                      onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                      className="p-1 hover:bg-gray-200 rounded-full transition-colors"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                  <button
                    onClick={() => onRemoveItem(item.id)}
                    className="p-1 hover:bg-red-100 text-red-500 rounded-full transition-colors"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-gray-200 p-4">
            <div className="flex justify-between items-center mb-4">
              <span className="font-black uppercase tracking-wide">Total:</span>
              <span className="text-xl font-black text-purple-600">${total.toFixed(2)}</span>
            </div>
            <div className="flex space-x-2">
              <button
                onClick={onViewCart}
                className="flex-1 bg-gray-900 text-white py-3 px-4 rounded-none font-black uppercase tracking-wide hover:bg-gray-800 transition-colors"
              >
                View Cart
              </button>
              <button
                onClick={onCheckout}
                className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 px-4 rounded-none font-black uppercase tracking-wide hover:from-purple-700 hover:to-pink-700 transition-colors"
              >
                Checkout
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartDropdown;