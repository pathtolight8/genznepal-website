import React from 'react';
import { PROJECT_CONFIG } from '../constants';
import { Button } from './Button';

export const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-gray-50 via-white to-gray-50 pt-28 md:pt-36 pb-24 border-b border-gray-100">
      <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none" />
      <div className="absolute -right-32 -top-32 w-80 h-80 bg-brand-red/10 rounded-full blur-3xl" />
      <div className="absolute -left-32 bottom-10 w-72 h-72 bg-gray-900/5 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-fade-in-up">
            <div className="inline-flex items-center space-x-3 bg-white/70 backdrop-blur-lg border border-gray-200 px-4 py-2 rounded-full shadow-sm">
              <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-sm font-semibold text-gray-700">Live on {PROJECT_CONFIG.network}</span>
              <span className="text-xs font-mono text-gray-500 bg-gray-100 px-2 py-1 rounded">${PROJECT_CONFIG.ticker}</span>
            </div>

            <div className="space-y-4">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-red">The next generation Solana culture drop</p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-gray-900 leading-tight">
                {PROJECT_CONFIG.name}
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-brand-red to-gray-900">Built with community-first precision.</span>
              </h1>
              <p className="text-lg sm:text-xl text-gray-600 leading-relaxed max-w-xl">
                A disciplined, transparent memecoin engineered for velocity on Solana. Auditable contract, clear communication, and a team that ships like clockwork.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={() => document.getElementById('contract')?.scrollIntoView({ behavior: 'smooth' })}
                className="shadow-xl shadow-brand-red/10"
              >
                View official contract
              </Button>
              <Button
                variant="outline"
                onClick={() => window.open(PROJECT_CONFIG.socials.twitter, '_blank')}
                className="backdrop-blur-lg"
              >
                Join us on X
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-4 max-w-lg">
              {["Transparent Launch", "24/7 Support", "Industry-grade Security"].map((item) => (
                <div key={item} className="bg-white/70 backdrop-blur-lg border border-gray-200 rounded-2xl px-4 py-3 shadow-sm text-center">
                  <p className="text-xs font-semibold text-gray-500">{item}</p>
                  <div className="mt-2 h-1 rounded-full bg-gradient-to-r from-brand-red to-gray-900" />
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-br from-white via-brand-red/5 to-gray-900/5 rounded-[32px] blur-3xl" />
            <div className="relative bg-white/80 backdrop-blur-xl border border-gray-200 shadow-2xl shadow-brand-red/10 rounded-[28px] p-6 md:p-8 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500 font-medium">Official identity</p>
                  <h3 className="text-2xl font-bold text-gray-900">${PROJECT_CONFIG.ticker} • {PROJECT_CONFIG.network}</h3>
                </div>
                <div className="h-12 w-12 rounded-2xl bg-brand-red text-white flex items-center justify-center font-black text-xl shadow-lg shadow-brand-red/30">
                  $ 
                </div>
              </div>

              <div className="relative w-full rounded-2xl overflow-hidden ring-1 ring-gray-200 shadow-lg">
                <img
                  src={PROJECT_CONFIG.images.logo}
                  alt={`${PROJECT_CONFIG.name} Banner`}
                  className="w-full h-auto object-cover bg-gray-50"
                  fetchPriority="high"
                  width="1200"
                  height="630"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/30 to-transparent" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                {[{ label: 'Chain', value: PROJECT_CONFIG.network }, { label: 'Ticker', value: `$${PROJECT_CONFIG.ticker}` }, { label: 'Status', value: 'Deployed' }, { label: 'Mode', value: 'Community-first' }].map((item) => (
                  <div key={item.label} className="p-4 border border-gray-200 rounded-xl bg-white/60">
                    <p className="text-xs text-gray-500 uppercase tracking-wide">{item.label}</p>
                    <p className="text-lg font-semibold text-gray-900 mt-1">{item.value}</p>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-2xl bg-gray-50">
                <div>
                  <p className="text-xs text-gray-500">Contract address</p>
                  <p className="text-sm font-mono text-gray-900 truncate max-w-[220px]">{PROJECT_CONFIG.ca}</p>
                </div>
                <Button
                  variant="outline"
                  onClick={() => document.getElementById('contract')?.scrollIntoView({ behavior: 'smooth' })}
                  className="px-4 py-2 text-sm"
                >
                  View details
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};