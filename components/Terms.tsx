import React, { useEffect } from 'react';
import { ArrowLeft, AlertTriangle, ShieldAlert } from 'lucide-react';
import { PROJECT_CONFIG } from '../constants';

interface TermsProps {
  onBack: () => void;
}

export const Terms: React.FC<TermsProps> = ({ onBack }) => {
  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-24 pb-16 px-4 max-w-4xl mx-auto min-h-screen animate-fade-in bg-white">
      <div className="mb-8">
        <button 
          onClick={onBack}
          className="flex items-center text-gray-500 hover:text-brand-red transition-colors group font-medium"
        >
          <ArrowLeft size={20} className="mr-2 group-hover:-translate-x-1 transition-transform" />
          Back to Home
        </button>
      </div>

      <div className="border-b border-gray-200 pb-6 mb-8">
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-2">
          Terms and Conditions
        </h1>
        <p className="text-gray-500">Last Modified: {new Date().toLocaleDateString()}</p>
      </div>

      <div className="prose prose-lg text-gray-700 max-w-none space-y-12">
        
        {/* Section 1: Introduction */}
        <section>
          <h3 className="text-xl font-bold text-gray-900 mb-4 uppercase tracking-wide">1. Agreement to Terms</h3>
          <p>
            By accessing or using the website, purchasing, or holding {PROJECT_CONFIG.name} (${PROJECT_CONFIG.ticker}) tokens, you agree to be bound by these Terms and Conditions. If you do not agree, you are not permitted to access or use our platform or tokens.
          </p>
          <p className="mt-4 font-semibold text-gray-900">
            You represent that you are at least 18 years of age and have the full right and authority to enter into these Terms.
          </p>
        </section>

        {/* Section 2: Core Disclaimer - The most important part */}
        <section className="bg-red-50 border-l-4 border-brand-red p-6 rounded-r-lg">
          <div className="flex items-start">
            <ShieldAlert className="text-brand-red flex-shrink-0 mr-3 mt-1" size={24} />
            <div>
              <h3 className="text-xl font-bold text-brand-red mb-2 uppercase tracking-wide">2. Nature of the Token</h3>
              <p className="font-bold text-gray-900 mb-4">
                ${PROJECT_CONFIG.ticker} tokens are NOT financial instruments, investments, or securities.
              </p>
              <ul className="list-disc pl-5 space-y-2 text-gray-800">
                <li>They exist purely for <strong>entertainment, social, and community purposes</strong>.</li>
                <li>There is <strong>no promise of value, profit, or return on investment</strong>.</li>
                <li>The token does not provide any ownership rights, voting rights, or share in any profits.</li>
                <li>We do not guarantee any roadmap, utility, or future development.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Section 3: No Expectation of Profit */}
        <section>
          <h3 className="text-xl font-bold text-gray-900 mb-4 uppercase tracking-wide">3. No Expectation of Profit</h3>
          <p>
            The project team does not undertake any managerial or entrepreneurial efforts from which you could reasonably expect profits. Funds (if any) are not guaranteed to be deployed for development. The purchase of ${PROJECT_CONFIG.ticker} is strictly speculative. You should not expect to recoup any of the purchase amount.
          </p>
        </section>

        {/* Section 4: Risks */}
        <section>
          <h3 className="text-xl font-bold text-gray-900 mb-4 uppercase tracking-wide">4. High Risk & Volatility</h3>
          <p>
            Crypto assets, especially memecoins on the Solana blockchain, are extremely volatile.
          </p>
          <ul className="list-disc pl-5 mt-4 space-y-2">
            <li><strong>Market Risk:</strong> The price can drop to zero in seconds.</li>
            <li><strong>Regulatory Risk:</strong> New regulations could adversely affect the token.</li>
            <li><strong>Technical Risk:</strong> Smart contracts and blockchains can suffer from bugs, exploits, or failures.</li>
          </ul>
          <p className="mt-4 font-bold">
            You assume all risks associated with purchasing, holding, and trading ${PROJECT_CONFIG.ticker}.
          </p>
        </section>

        {/* Section 5: Wallet Security */}
        <section>
          <h3 className="text-xl font-bold text-gray-900 mb-4 uppercase tracking-wide">5. Wallet Security</h3>
          <p>
            You are solely responsible for the security of your crypto wallet (e.g., Phantom). We have no access to your wallet and cannot recover lost funds or reverse transactions. If you lose your private keys or are hacked, your assets are gone forever.
          </p>
        </section>

        {/* Section 6: Limitation of Liability */}
        <section>
          <h3 className="text-xl font-bold text-gray-900 mb-4 uppercase tracking-wide">6. Limitation of Liability</h3>
          <p className="uppercase text-sm font-bold text-gray-500 mb-2">Read Carefully</p>
          <p>
            To the fullest extent permitted by law, the {PROJECT_CONFIG.name} team and its affiliates shall not be liable for any direct, indirect, incidental, or consequential damages arising out of your use of the website or the token. The platform and token are provided on an "AS IS" and "AS AVAILABLE" basis without warranties of any kind.
          </p>
        </section>

      </div>
      
      <div className="mt-16 pt-8 border-t border-gray-200 text-center">
        <button 
          onClick={onBack}
          className="inline-flex items-center text-brand-red font-bold hover:underline"
        >
          <ArrowLeft size={16} className="mr-2" /> Return to Main Site
        </button>
      </div>
    </div>
  );
};