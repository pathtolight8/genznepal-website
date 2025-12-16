import React from 'react';
import { PROJECT_CONFIG } from '../constants';
import { CopyToClipboard } from './CopyToClipboard';
import { ShieldCheck, Zap, AlertTriangle } from 'lucide-react';

export const ContractInfo: React.FC = () => {
  return (
    <section id="contract" className="py-20 bg-gray-50/50 border-y border-gray-100">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4 tracking-tight">Official Contract</h2>
          <p className="text-lg text-gray-500">
            Verify the token address on the {PROJECT_CONFIG.network} blockchain.
          </p>
        </div>

        <div className="bg-white p-6 md:p-10 rounded-2xl shadow-xl shadow-gray-200/50 border border-gray-100">
          <CopyToClipboard 
            label="Contract Address (CA)" 
            text={PROJECT_CONFIG.ca} 
          />

          <div className="mt-8 p-6 bg-amber-50/80 border border-amber-100 rounded-xl text-sm text-amber-900 flex items-start">
            <AlertTriangle className="flex-shrink-0 w-5 h-5 mr-3 text-amber-600 mt-0.5" />
            <div>
              <p className="font-bold mb-2 text-base">
                Safety Warning
              </p>
              <p className="leading-relaxed text-amber-800">
                Always verify the official address posted on our <a href={PROJECT_CONFIG.socials.twitter} target="_blank" rel="noopener noreferrer" className="underline font-bold hover:text-amber-950 decoration-amber-300 decoration-2 underline-offset-2">X (Twitter) page</a>.
                <br />
                <span className="mt-1 block">Never trust CAs from unofficial sources.</span>
              </p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10 pt-10 border-t border-gray-100">
            <div className="flex flex-col items-center text-center group">
              <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <ShieldCheck size={24} strokeWidth={2.5} />
              </div>
              <h3 className="font-bold text-gray-900 text-lg">Secure & Verified</h3>
              <p className="text-sm text-gray-500 mt-1">Standard SPL Token</p>
            </div>
            <div className="flex flex-col items-center text-center group">
              <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <Zap size={24} strokeWidth={2.5} />
              </div>
              <h3 className="font-bold text-gray-900 text-lg">Lightning Fast</h3>
              <p className="text-sm text-gray-500 mt-1">Powered by Solana</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};