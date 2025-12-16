import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ContractInfo } from './components/ContractInfo';
import { HowToBuy } from './components/HowToBuy';
import { Footer } from './components/Footer';
import { About } from './components/About';
import { Terms } from './components/Terms';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<'home' | 'about' | 'terms'>('home');

  const handleNavigation = (page: 'home' | 'about' | 'terms', sectionId?: string) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);

    // If there is a section ID and we are navigating to home, wait for render then scroll
    if (page === 'home' && sectionId) {
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      <Header onNavigate={handleNavigation} />
      
      <main className="flex-grow">
        {currentPage === 'home' ? (
          <>
            <Hero />
            <ContractInfo />
            <HowToBuy />
          </>
        ) : currentPage === 'about' ? (
          <About onBack={() => handleNavigation('home')} />
        ) : (
          <Terms onBack={() => handleNavigation('home')} />
        )}
      </main>

      <Footer onNavigate={handleNavigation} />
    </div>
  );
};

export default App;