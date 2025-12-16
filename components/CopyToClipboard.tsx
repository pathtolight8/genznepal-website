import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';

interface CopyToClipboardProps {
  text: string;
  label?: string;
}

export const CopyToClipboard: React.FC<CopyToClipboardProps> = ({ text, label }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  return (
    <div className="w-full">
      {label && <p className="text-sm text-gray-500 mb-1">{label}</p>}
      <div 
        onClick={handleCopy}
        className="group relative flex items-center justify-between w-full p-4 bg-gray-50 border border-gray-200 rounded-lg cursor-pointer hover:border-brand-red hover:bg-red-50 transition-all duration-200"
      >
        <code className="font-mono text-sm sm:text-base text-gray-800 break-all mr-4">
          {text}
        </code>
        <div className="flex-shrink-0 text-gray-400 group-hover:text-brand-red transition-colors">
          {copied ? <Check size={20} /> : <Copy size={20} />}
        </div>
        
        {copied && (
          <div className="absolute top-[-40px] right-0 bg-black text-white text-xs py-1 px-3 rounded shadow-lg animate-fade-in-up">
            Copied!
          </div>
        )}
      </div>
    </div>
  );
};