import React from 'react';
import { PROJECT_CONFIG } from '../constants';
import { Button } from './Button';

export const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-44 md:pb-32 px-4 overflow-hidden border-b border-gray-100">
      
      {/* Background decoration */}
      <div className="absolute inset-0 bg-grid-pattern z-0 opacity-60 pointer-events-none"></div>
      
      <div className="max-w-6xl mx-auto text-center relative z-10 animate-fade-in-up">
        
        {/* Main Hero Image - Priority Loading */}
        <div className="mb-12 w-full flex justify-center">
            <div className="relative w-full max-w-4xl rounded-3xl overflow-hidden shadow-2xl shadow-gray-200/50 ring-1 ring-gray-900/5 transform hover:scale-[1.01] transition-transform duration-700">
                <img 
                    src={PROJECT_CONFIG.images.logo} 
                    alt={`${PROJECT_CONFIG.name} Banner`} 
                    className="w-full h-auto object-cover bg-gray-50"
                    fetchPriority="high"
                    width="1200"
                    height="630"
                />
            </div>
        </div>
        
        <div className="space-y-6 mb-10">
          <h1 className="text-5xl md:text-8xl font-black tracking-tighter text-gray-900 uppercase">
            {PROJECT_CONFIG.name}
          </h1>
          
          <div className="inline-flex items-center space-x-2 bg-gray-900 text-white px-6 py-2 rounded-full text-sm md:text-base font-mono font-medium shadow-lg">
             <span className="text-brand-red font-bold">$</span>
             <span>{PROJECT_CONFIG.ticker}</span>
          </div>
        </div>

        <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed font-light">
          The official memecoin project on the Solana Blockchain.
          <br />
          <strong className="text-brand-dark font-semibold">Simple. Direct. Verified.</strong>
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-5">
          <Button 
            onClick={() => document.getElementById('contract')?.scrollIntoView({ behavior: 'smooth'})}
            className="shadow-xl shadow-brand-red/10"
          >
            View Contract Address
          </Button>
          <Button variant="outline" onClick={() => window.open(PROJECT_CONFIG.socials.twitter, '_blank')}>
            Official X (Twitter)
          </Button>
        </div>
      </div>
    </section>
  );
};