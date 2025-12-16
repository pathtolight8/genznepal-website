import React from 'react';
import { PROJECT_CONFIG } from '../constants';
import { Menu, X, ExternalLink } from 'lucide-react';

interface HeaderProps {
  onNavigate: (page: 'home' | 'about' | 'terms', sectionId?: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ onNavigate }) => {
  const [isOpen, setIsOpen] = React.useState(false);

  const handleNavClick = (page: 'home' | 'about' | 'terms', sectionId?: string) => {
    setIsOpen(false);
    onNavigate(page, sectionId);
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-md z-50 border-b border-gray-100 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          
          {/* Logo / Name */}
          <div className="flex items-center space-x-3 cursor-pointer group" onClick={() => handleNavClick('home')}>
             <img 
               src={PROJECT_CONFIG.images.logo} 
               alt="Logo" 
               className="w-10 h-auto object-contain"
             />
            <span className="font-black text-2xl tracking-tight text-gray-900 group-hover:text-gray-800 transition-colors">
              <span className="text-brand-red mr-0.5">$</span>{PROJECT_CONFIG.ticker}
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-8">
            <button onClick={() => handleNavClick('about')} className="text-gray-600 hover:text-brand-red font-bold transition-colors">About</button>
            <button onClick={() => handleNavClick('home', 'contract')} className="text-gray-600 hover:text-brand-red font-bold transition-colors">Contract</button>
            <button onClick={() => handleNavClick('home', 'buy')} className="text-gray-600 hover:text-brand-red font-bold transition-colors">How to Buy</button>
            <a href={PROJECT_CONFIG.socials.twitter} target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-brand-red font-bold transition-colors flex items-center">
              Socials <ExternalLink size={15} className="ml-1.5" strokeWidth={2.5} />
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600 p-2 hover:text-brand-red transition-colors">
              {isOpen ? <X size={28} strokeWidth={2.5} /> : <Menu size={28} strokeWidth={2.5} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-lg absolute w-full left-0 animate-fade-in-down">
          <div className="px-4 pt-4 pb-8 space-y-2">
            <button onClick={() => handleNavClick('about')} className="block w-full text-left px-4 py-4 text-lg font-bold text-gray-800 hover:bg-red-50 hover:text-brand-red rounded-xl transition-colors">About</button>
            <button onClick={() => handleNavClick('home', 'contract')} className="block w-full text-left px-4 py-4 text-lg font-bold text-gray-800 hover:bg-red-50 hover:text-brand-red rounded-xl transition-colors">Contract</button>
            <button onClick={() => handleNavClick('home', 'buy')} className="block w-full text-left px-4 py-4 text-lg font-bold text-gray-800 hover:bg-red-50 hover:text-brand-red rounded-xl transition-colors">How to Buy</button>
            <a href={PROJECT_CONFIG.socials.twitter} target="_blank" rel="noopener noreferrer" className="block w-full text-left px-4 py-4 text-lg font-bold text-gray-800 hover:bg-red-50 hover:text-brand-red rounded-xl transition-colors flex items-center justify-between">
              Twitter / X <ExternalLink size={18} />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};