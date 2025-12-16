import React from 'react';
import { PROJECT_CONFIG } from '../constants';
import { AlertTriangle } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: 'home' | 'about' | 'terms') => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-[1.2fr,1fr] gap-10 mb-14">
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <img src={PROJECT_CONFIG.images.logo} alt="Logo" className="w-12 h-12 rounded-xl object-cover" />
              <div>
                <p className="text-sm text-gray-400">Solana memecoin</p>
                <h4 className="text-3xl font-black tracking-tight">{PROJECT_CONFIG.name}</h4>
              </div>
            </div>
            <p className="text-gray-400 max-w-xl leading-relaxed">
              Built by a relentless team who ships at the pace of the internet. Transparent, community-led, and obsessively focused on credibility.
            </p>
            <div className="flex items-center space-x-4">
              <a href={PROJECT_CONFIG.socials.twitter} target="_blank" rel="noopener noreferrer" className="inline-flex items-center px-4 py-2 rounded-full bg-white text-gray-900 font-semibold shadow hover:-translate-y-0.5 transition-all">
                Follow on X
              </a>
              <button onClick={() => onNavigate('terms')} className="text-gray-400 hover:text-white transition-colors">Terms</button>
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 md:p-7 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.7)]">
            <div className="flex items-center space-x-3 text-brand-red mb-4">
              <AlertTriangle />
              <span className="text-sm font-semibold uppercase tracking-[0.2em]">Important notice</span>
            </div>
            <p className="text-base text-gray-200 leading-relaxed">
              ${PROJECT_CONFIG.ticker} tokens are not financial instruments, investments, or securities. They exist purely for entertainment and community participation. There is no guarantee of value or return. Always conduct independent research and only trade what you can afford to lose.
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between text-sm text-gray-500 border-t border-white/10 pt-6">
          <p>&copy; {new Date().getFullYear()} {PROJECT_CONFIG.name}. All rights reserved.</p>
          <div className="flex space-x-4 mt-3 sm:mt-0">
            <a href="https://solscan.io" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Solscan</a>
            <a href={PROJECT_CONFIG.socials.twitter} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Twitter / X</a>
          </div>
        </div>
      </div>
    </footer>
  );
};