import React, { useState } from 'react';
import { Button } from './Button';
import { ShieldCheck, Globe, Vote, ArrowLeft, Lightbulb } from 'lucide-react';
import { PROJECT_CONFIG } from '../constants';

interface AboutProps {
  onBack: () => void;
}

export const About: React.FC<AboutProps> = ({ onBack }) => {
  const [isImageLoaded, setIsImageLoaded] = useState(false);

  return (
    <div className="pt-28 pb-20 px-4 max-w-4xl mx-auto min-h-screen animate-fade-in">
      <div className="mb-10">
        <button 
          onClick={onBack}
          className="flex items-center text-gray-500 hover:text-brand-red transition-colors group font-medium"
        >
          <ArrowLeft size={20} className="mr-2 group-hover:-translate-x-1 transition-transform" />
          Back to Home
        </button>
      </div>

      <div className="border-l-4 border-brand-red pl-8 mb-16">
        <h1 className="text-4xl md:text-6xl font-black tracking-tight text-gray-900 mb-4">
          Ethical Governance
        </h1>
        <p className="text-xl md:text-2xl text-brand-red font-mono">The Principles of September 2025</p>
      </div>

      <div className="prose prose-lg prose-gray text-gray-600 mb-16 max-w-none leading-relaxed">
        <p className="text-xl md:text-2xl font-light text-gray-800 mb-6">
          <span className="font-bold text-brand-dark">GENZNEPAL</span> is more than a digital asset; it is a symbol of a generation's commitment to integrity. In September 2025, the youth of Nepal demonstrated that transparency and accountability are non-negotiable pillars of a modern society.
        </p>
      </div>

      {/* Featured Community Image - Optimized for performance */}
      <div className={`mb-20 w-full rounded-3xl overflow-hidden shadow-2xl border border-gray-100 bg-gray-100 transition-all duration-700 ${isImageLoaded ? 'opacity-100' : 'opacity-50 blur-sm'}`}>
        <img 
          src={PROJECT_CONFIG.images.community} 
          alt="GENZNEPAL Community" 
          className="w-full h-auto object-cover"
          loading="lazy"
          decoding="async"
          onLoad={() => setIsImageLoaded(true)}
        />
      </div>

      {/* Timeline / Key Events */}
      <div className="space-y-16 mb-20">
        
        {/* Event 1 */}
        <div className="flex flex-col md:flex-row gap-8 items-start">
          <div className="md:w-1/3 flex-shrink-0">
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <ShieldCheck className="text-brand-red mb-3" size={36} />
              <h3 className="text-lg font-bold text-gray-900">Zero Tolerance</h3>
              <p className="text-sm font-mono text-gray-500 mt-1">Against Corruption</p>
            </div>
          </div>
          <div className="md:w-2/3 pt-2">
            <h4 className="text-2xl font-bold text-gray-900 mb-3">Demanding Integrity</h4>
            <p className="text-gray-600 text-lg leading-relaxed">
              The movement was born from a fundamental ethical stance: public funds must serve the public. We advocate for a system where governance is transparent, and leadership is defined by service to the nation rather than personal privilege.
            </p>
          </div>
        </div>

        {/* Event 2 */}
        <div className="flex flex-col md:flex-row gap-8 items-start">
          <div className="md:w-1/3 flex-shrink-0">
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <Globe className="text-brand-red mb-3" size={36} />
              <h3 className="text-lg font-bold text-gray-900">Digital Rights</h3>
              <p className="text-sm font-mono text-gray-500 mt-1">Freedom of Connection</p>
            </div>
          </div>
          <div className="md:w-2/3 pt-2">
            <h4 className="text-2xl font-bold text-gray-900 mb-3">Access to Information</h4>
            <p className="text-gray-600 text-lg leading-relaxed">
              In an interconnected world, access to information is a human right. When faced with restrictions, the community stood firm, championing the internet as a vital space for free expression, education, and peaceful assembly.
            </p>
          </div>
        </div>

        {/* Event 3 */}
        <div className="flex flex-col md:flex-row gap-8 items-start">
          <div className="md:w-1/3 flex-shrink-0">
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <Vote className="text-brand-red mb-3" size={36} />
              <h3 className="text-lg font-bold text-gray-900">Modern Democracy</h3>
              <p className="text-sm font-mono text-gray-500 mt-1">The Discord Vote</p>
            </div>
          </div>
          <div className="md:w-2/3 pt-2">
            <h4 className="text-2xl font-bold text-gray-900 mb-3">Technological Consensus</h4>
            <p className="text-gray-600 text-lg leading-relaxed">
              History was made when technology bridged the gap between the people and power. The utilization of digital platforms for consensus building demonstrated a peaceful, efficient, and transparent method for democratic participation.
            </p>
          </div>
        </div>

      </div>

      <div className="bg-brand-dark text-white p-10 md:p-12 rounded-3xl mb-16 shadow-2xl relative overflow-hidden">
        <div className="relative z-10">
            <h2 className="text-3xl font-bold mb-6 flex items-center">
            <Lightbulb className="mr-4 text-yellow-400" size={32} /> The Mission
            </h2>
            <p className="text-gray-300 mb-6 text-lg leading-relaxed">
            We believe in a future where trust is established through code and community verification.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
            <span className="text-white font-bold border-b border-brand-red">${PROJECT_CONFIG.ticker}</span> exists on the blockchain to permanently enshrine these ethical standards—ensuring that the call for transparency is never silenced or forgotten.
            </p>
        </div>
      </div>

      <div className="text-center pt-8 border-t border-gray-100">
        <Button onClick={() => window.open(PROJECT_CONFIG.socials.twitter, '_blank')} className="px-10 py-4 text-lg">
          Join the Movement
        </Button>
      </div>
    </div>
  );
};