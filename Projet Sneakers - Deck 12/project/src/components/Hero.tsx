import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';

interface HeroProps {
  onShopClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onShopClick }) => {

  return (
    <section className="relative bg-gradient-to-br from-black via-gray-900 to-purple-900 text-white overflow-hidden">
      <div className="absolute inset-0 bg-black opacity-60"></div>
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://live.staticflickr.com/3141/3094894425_33159754d7_b.jpg')`
        }}
      ></div>
      
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-black/80"></div>
      
      <div className="absolute top-20 left-10 text-6xl font-black text-white/10 transform -rotate-12 select-none">
        STREET
      </div>
      <div className="absolute bottom-20 right-10 text-8xl font-black text-white/10 transform rotate-12 select-none">
        CULTURE
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <div className="text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight uppercase tracking-wider">
              Skate the
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-yellow-400"> Streets</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-200 leading-relaxed font-medium">
              Raw. Authentic. Street-tested sneakers for skaters who live the culture. From park sessions to street spots, gear up with Deck 12.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={onShopClick}
                className="group bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-none text-lg font-black uppercase tracking-wider hover:from-purple-700 hover:to-pink-700 transition-all duration-300 transform hover:scale-105 flex items-center justify-center shadow-lg border-2 border-transparent hover:border-yellow-400"
              >
                Hit the Shop
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;