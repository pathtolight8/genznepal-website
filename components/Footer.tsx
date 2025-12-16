import React from 'react';
import { PROJECT_CONFIG } from '../constants';
import { AlertTriangle } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: 'home' | 'about' | 'terms') => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-brand-dark text-white pt-20 pb-12 border-t border-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row justify-between items-center mb-16">
          <div className="mb-8 md:mb-0 text-center md:text-left">
            <h4 className="text-3xl font-extrabold uppercase tracking-tight text-white mb-2">{PROJECT_CONFIG.name}</h4>
            <p className="text-gray-400 text-lg font-mono">${PROJECT_CONFIG.ticker}</p>
          </div>
          
          <div className="flex space-x-8">
            <a href={PROJECT_CONFIG.socials.twitter} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-brand-red transition-colors text-lg font-medium">
              X (Twitter)
            </a>
            <a href="https://solscan.io" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-brand-red transition-colors text-lg font-medium">
              Solscan
            </a>
          </div>
        </div>

        {/* High Priority Disclaimer Section */}
        <div className="border-4 border-brand-red rounded-3xl p-8 md:p-10 bg-gradient-to-br from-gray-900 to-black relative overflow-hidden shadow-2xl shadow-red-900/20">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <AlertTriangle size={120} className="text-brand-red" />
          </div>
          
          <div className="relative z-10 text-center md:text-left">
            <div className="inline-flex items-center justify-center md:justify-start space-x-3 mb-4 text-brand-red">
              <AlertTriangle size={32} />
              <span className="text-xl font-bold uppercase tracking-widest">Crucial Information</span>
            </div>
            
            <p className="text-xl md:text-2xl font-bold leading-relaxed text-gray-100 max-w-5xl">
              ${PROJECT_CONFIG.ticker} tokens are not financial instruments, investments, or securities. They exist purely for entertainment and community use. There is no promise of value or profit. Users must conduct their own research and participate at their own risk.
            </p>
          </div>
        </div>
        
        <div className="mt-12 flex flex-col items-center space-y-4 text-sm text-gray-600 font-mono">
          <p>&copy; {new Date().getFullYear()} {PROJECT_CONFIG.name}. All rights reserved.</p>
          <button 
            onClick={() => onNavigate('terms')} 
            className="hover:text-gray-400 transition-colors underline decoration-gray-700 underline-offset-4"
          >
            Terms and Conditions
          </button>
        </div>
      </div>
    </footer>
  );
};