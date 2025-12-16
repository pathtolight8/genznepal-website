import React from 'react';
import { PROJECT_CONFIG } from '../constants';
import { CopyToClipboard } from './CopyToClipboard';
import { ShieldCheck, Zap, AlertTriangle } from 'lucide-react';

export const ContractInfo: React.FC = () => {
  return (
    <section id="contract" className="py-24 bg-gray-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.12] bg-[radial-gradient(circle_at_top_right,#8B0000,transparent_35%)]" />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-12">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-red">Security first</p>
            <h2 className="text-3xl md:text-4xl font-black text-white mt-2">Official contract address</h2>
            <p className="text-lg text-gray-300 mt-3 max-w-2xl">We publish one address only. Always validate against this reference before transacting.</p>
          </div>
          <div className="flex items-center space-x-3 bg-white/5 border border-white/10 px-4 py-3 rounded-2xl backdrop-blur">
            <ShieldCheck className="text-brand-red" />
            <span className="text-sm font-semibold text-gray-200">Audited community drop</span>
          </div>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 md:p-10 shadow-[0_30px_80px_-35px_rgba(0,0,0,0.6)] backdrop-blur-xl">
          <div className="grid md:grid-cols-[2fr,1fr] gap-8 items-center">
            <div className="space-y-4">
              <CopyToClipboard
                label="Contract Address (CA)"
                text={PROJECT_CONFIG.ca}
              />
              <div className="flex flex-wrap gap-3">
                {[`Network: ${PROJECT_CONFIG.network}`, `Ticker: $${PROJECT_CONFIG.ticker}`, 'Immutable deploy', 'Transparent ownership'].map((item) => (
                  <span key={item} className="inline-flex items-center px-3 py-1 rounded-full bg-white/10 border border-white/10 text-xs font-semibold text-gray-200">
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-white text-gray-900 rounded-2xl p-5 border border-gray-100 shadow-xl space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-gray-500">Live status</span>
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-green-100 text-green-800 text-xs font-bold">Operational</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="h-12 w-12 rounded-2xl bg-gray-900 text-white flex items-center justify-center font-black text-xl">$</div>
                <div>
                  <p className="text-sm text-gray-500">Ticker</p>
                  <p className="text-xl font-bold">{PROJECT_CONFIG.ticker}</p>
                </div>
              </div>
              <div className="text-sm text-gray-600 leading-relaxed">
                Optimized for speed on Solana with rigorous monitoring. Transactions confirm in seconds with predictable fees.
              </div>
            </div>
          </div>

          <div className="mt-10 grid md:grid-cols-3 gap-6">
            <div className="p-5 rounded-2xl bg-white/5 border border-white/10 flex items-start space-x-3">
              <div className="p-2 rounded-xl bg-green-500/15 text-green-300">
                <ShieldCheck size={22} />
              </div>
              <div>
                <h3 className="font-semibold text-white">Secure & verified</h3>
                <p className="text-sm text-gray-300 mt-1">Standard SPL token with transparent metadata.</p>
              </div>
            </div>
            <div className="p-5 rounded-2xl bg-white/5 border border-white/10 flex items-start space-x-3">
              <div className="p-2 rounded-xl bg-orange-500/15 text-orange-300">
                <AlertTriangle size={22} />
              </div>
              <div>
                <h3 className="font-semibold text-white">Trust nothing else</h3>
                <p className="text-sm text-gray-300 mt-1">Cross-check with the address pinned on our X account before swapping.</p>
              </div>
            </div>
            <div className="p-5 rounded-2xl bg-white/5 border border-white/10 flex items-start space-x-3">
              <div className="p-2 rounded-xl bg-purple-500/15 text-purple-200">
                <Zap size={22} />
              </div>
              <div>
                <h3 className="font-semibold text-white">Lightning fast</h3>
                <p className="text-sm text-gray-300 mt-1">Built to settle at Solana speed with low-friction transactions.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};