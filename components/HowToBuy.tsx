import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PROJECT_CONFIG } from '../constants';

export const HowToBuy: React.FC = () => {
  return (
    <section id="buy" className="py-20 md:py-32 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 tracking-tight">Acquisition Channels</h2>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed">
            {PROJECT_CONFIG.name} is available for purchase through standardized decentralized finance protocols.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          
          {/* Phantom Option */}
          <div className="group bg-gray-50 border-2 border-gray-100 rounded-3xl p-10 hover:border-brand-red hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center">
            <div className="w-24 h-24 mb-6 rounded-2xl overflow-hidden shadow-sm bg-white p-2">
               <img 
                 src={PROJECT_CONFIG.images.phantom} 
                 alt="Phantom Wallet" 
                 className="w-full h-full object-contain transform group-hover:scale-110 transition-transform duration-300"
               />
            </div>
            
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
               Phantom Wallet
            </h3>
            
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              The recommended wallet for Solana. Download, deposit SOL, and swap directly within the app.
            </p>
            
            <a 
              href={PROJECT_CONFIG.links.phantom} 
              target="_blank" 
              rel="noopener noreferrer"
              className="mt-auto inline-flex items-center justify-center px-8 py-4 bg-white border-2 border-gray-200 rounded-xl text-lg font-bold text-gray-900 hover:border-brand-red hover:text-brand-red transition-all w-full"
            >
              Download Phantom <ArrowRight size={20} className="ml-2" />
            </a>
          </div>

          {/* Moonshot Option */}
          <div className="group bg-gray-50 border-2 border-gray-100 rounded-3xl p-10 hover:border-brand-red hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center">
            <div className="w-24 h-24 mb-6 rounded-full overflow-hidden shadow-sm bg-white">
               <img 
                 src={PROJECT_CONFIG.images.moonshot} 
                 alt="Moonshot" 
                 className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-300"
               />
            </div>
            
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
               Moonshot
            </h3>
            
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Purchase directly using Moonshot for a streamlined experience. Paste the CA to find the pair.
            </p>
            
            <a 
               href={PROJECT_CONFIG.links.moonshot}
               target="_blank" 
               rel="noopener noreferrer"
               className="mt-auto inline-flex items-center justify-center px-8 py-4 bg-white border-2 border-gray-200 rounded-xl text-lg font-bold text-gray-900 hover:border-brand-red hover:text-brand-red transition-all w-full"
            >
              Go to Moonshot <ArrowRight size={20} className="ml-2" />
            </a>
          </div>

        </div>
      </div>
    </section>
  );
};