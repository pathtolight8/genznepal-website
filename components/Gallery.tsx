import React from 'react';
import { PROJECT_CONFIG } from '../constants';

export const Gallery: React.FC = () => {
  return (
    <section className="py-12 bg-white border-b border-gray-100">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        
        {/* Flag / Logo centered above images */}
        <div className="flex justify-center mb-10">
          <div className="w-32 h-auto rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
             <img 
               src={PROJECT_CONFIG.images.logo} 
               alt="Nepal Flag" 
               className="w-full h-full object-contain" 
             />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Image 1 */}
          <div className="group relative rounded-2xl overflow-hidden shadow-lg border border-gray-100 aspect-[4/3]">
            <div className="absolute inset-0 bg-brand-dark/0 group-hover:bg-brand-dark/10 transition-colors duration-300 z-10" />
            <img 
              src={PROJECT_CONFIG.images.gallery1} 
              alt="Community Moment 1" 
              className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
            />
          </div>

          {/* Image 2 */}
          <div className="group relative rounded-2xl overflow-hidden shadow-lg border border-gray-100 aspect-[4/3]">
             <div className="absolute inset-0 bg-brand-dark/0 group-hover:bg-brand-dark/10 transition-colors duration-300 z-10" />
            <img 
              src={PROJECT_CONFIG.images.gallery2} 
              alt="Community Moment 2" 
              className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
            />
          </div>

        </div>
      </div>
    </section>
  );
};