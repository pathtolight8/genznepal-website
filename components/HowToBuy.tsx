import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PROJECT_CONFIG } from '../constants';

export const HowToBuy: React.FC = () => {
  return (
    <section id="buy" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-red">How to secure your position</p>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mt-3">Choose your launch pad</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto mt-4">
            Two trusted options to acquire {PROJECT_CONFIG.name}. Follow the steps and reference the contract address to avoid impersonators.
          </p>
        </div>

        <div className="grid lg:grid-cols-[1.1fr,0.9fr] gap-10">
          <div className="bg-gray-50 border border-gray-200 rounded-3xl p-10 shadow-[0_20px_60px_-30px_rgba(0,0,0,0.25)] relative overflow-hidden">
            <div className="absolute -right-16 -top-16 w-48 h-48 bg-brand-red/10 rounded-full blur-3xl" />
            <div className="relative z-10">
              <div className="flex items-center space-x-3 mb-8">
                <div className="w-16 h-16 rounded-2xl bg-white shadow-md flex items-center justify-center p-2">
                  <img
                    src={PROJECT_CONFIG.images.phantom}
                    alt="Phantom Wallet"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-500">Recommended path</p>
                  <h3 className="text-2xl font-bold text-gray-900">Phantom wallet</h3>
                </div>
              </div>

              <div className="space-y-4">
                {["Install Phantom from the official store and create your wallet.", "Deposit SOL or bridge in from your preferred exchange.", "Open the in-app swap, paste our official CA, and confirm the trade."].map((step, index) => (
                  <div key={step} className="flex items-start space-x-4">
                    <div className="h-10 w-10 rounded-full bg-white border border-gray-200 flex items-center justify-center font-bold text-brand-red shadow-sm">
                      {index + 1}
                    </div>
                    <p className="text-base text-gray-700 leading-relaxed flex-1">{step}</p>
                  </div>
                ))}
              </div>

              <a
                href={PROJECT_CONFIG.links.phantom}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center justify-center px-8 py-4 bg-brand-red text-white rounded-xl font-semibold shadow-lg shadow-brand-red/30 hover:-translate-y-0.5 transition-all"
              >
                Download Phantom <ArrowRight size={20} className="ml-2" />
              </a>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-3xl p-8 shadow-[0_20px_60px_-30px_rgba(0,0,0,0.2)] flex flex-col">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 rounded-2xl bg-gray-50 border border-gray-200 flex items-center justify-center overflow-hidden">
                <img
                  src={PROJECT_CONFIG.images.moonshot}
                  alt="Moonshot"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-500">Fast lane</p>
                <h3 className="text-2xl font-bold text-gray-900">Moonshot</h3>
              </div>
            </div>

            <p className="text-base text-gray-600 mt-6 leading-relaxed">
              Use Moonshot to route liquidity instantly. Paste the contract address and verify the pair details match the official listing before executing your swap.
            </p>

            <div className="mt-6 space-y-3 text-sm text-gray-700">
              <div className="flex items-start space-x-3">
                <span className="mt-1 inline-block h-2 w-2 rounded-full bg-brand-red" />
                <p>Double-check slippage settings to avoid failed transactions during high volatility.</p>
              </div>
              <div className="flex items-start space-x-3">
                <span className="mt-1 inline-block h-2 w-2 rounded-full bg-gray-800" />
                <p>Bookmark the official link below to avoid phishing pages.</p>
              </div>
            </div>

            <a
              href={PROJECT_CONFIG.links.moonshot}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto inline-flex items-center justify-center px-6 py-3 bg-gray-900 text-white rounded-xl font-semibold shadow hover:-translate-y-0.5 transition-all"
            >
              Go to Moonshot <ArrowRight size={18} className="ml-2" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};