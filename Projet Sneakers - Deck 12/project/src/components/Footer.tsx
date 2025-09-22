import React from 'react';
import { Facebook, Instagram, Twitter, Youtube, MapPin, Phone, Mail } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: string) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleNavigation = (page: string) => {
    onNavigate(page);
  };

  return (
    <footer className="bg-black text-white relative overflow-hidden">
      {/* Urban background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 text-9xl font-black text-purple-600 transform -rotate-12">DECK</div>
        <div className="absolute bottom-20 right-20 text-6xl font-black text-yellow-400 transform rotate-12">12</div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 mb-2 uppercase tracking-wider">Deck 12</h3>
            <div className="text-xs text-gray-400 font-bold uppercase tracking-widest mb-4">Skate Culture</div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Street-tested kicks for the culture. We live and breathe skateboarding, bringing you authentic gear that performs when it matters.
            </p>
            <div className="flex space-x-4">
              <button className="text-gray-400 hover:text-purple-400 transition-colors">
                <Facebook className="h-6 w-6" />
              </button>
              <button className="text-gray-400 hover:text-purple-400 transition-colors">
                <Instagram className="h-6 w-6" />
              </button>
              <button className="text-gray-400 hover:text-purple-400 transition-colors">
                <Twitter className="h-6 w-6" />
              </button>
              <button className="text-gray-400 hover:text-purple-400 transition-colors">
                <Youtube className="h-6 w-6" />
              </button>
            </div>
          </div>

          {/* Brands */}
          <div className="lg:col-span-1">
            <h4 className="text-lg font-black mb-4 uppercase tracking-wide">Brands</h4>
            <div className="grid grid-cols-2 gap-y-2 gap-x-4">
              <div className="text-gray-300 hover:text-purple-400 transition-colors font-medium cursor-pointer">
                Vans
              </div>
              <div className="text-gray-300 hover:text-purple-400 transition-colors font-medium cursor-pointer">
                Nike SB
              </div>
              <div className="text-gray-300 hover:text-purple-400 transition-colors font-medium cursor-pointer">
                Adidas
              </div>
              <div className="text-gray-300 hover:text-purple-400 transition-colors font-medium cursor-pointer">
                Converse
              </div>
              <div className="text-gray-300 hover:text-purple-400 transition-colors font-medium cursor-pointer">
                DC Shoes
              </div>
              <div className="text-gray-300 hover:text-purple-400 transition-colors font-medium cursor-pointer">
                Etnies
              </div>
              <div className="text-gray-300 hover:text-purple-400 transition-colors font-medium cursor-pointer">
                Emerica
              </div>
              <div className="text-gray-300 hover:text-purple-400 transition-colors font-medium cursor-pointer">
                New Balance
              </div>
              <div className="text-gray-300 hover:text-purple-400 transition-colors font-medium cursor-pointer">
                Feiyue
              </div>
              <div className="text-gray-300 hover:text-purple-400 transition-colors font-medium cursor-pointer">
                ES
              </div>
            </div>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-1">
            <h4 className="text-lg font-black mb-4 uppercase tracking-wide">Hit Us Up</h4>
            <div className="space-y-3">
              <div className="flex items-center text-gray-300">
                <MapPin className="h-5 w-5 mr-3 text-purple-400" />
                <span>123 Skate Plaza, Street City, SC 12345</span>
              </div>
              <div className="flex items-center text-gray-300">
                <Phone className="h-5 w-5 mr-3 text-purple-400" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center text-gray-300">
                <Mail className="h-5 w-5 mr-3 text-purple-400" />
                <span>info@deck12.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2024 Deck 12 Skate Culture. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 sm:mt-0">
            <button 
              onClick={() => onNavigate('legal')}
              className="text-gray-400 hover:text-purple-400 text-sm transition-colors"
            >
              Legal Information
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;