import React, { useEffect, useState } from 'react';
import CharactersPage from './features/characters/CharactersPage';

function App() {
  const [showTopButton, setShowTopButton] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowTopButton(window.scrollY > 250);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app-shell container py-4">
      <header className="app-header mb-4 text-center text-white">
        <div>
          <h1>Rick and Morty Explorer</h1>
        </div>
      </header>

      <CharactersPage />

      {showTopButton && (
        <button className="scroll-top-button" onClick={scrollToTop} aria-label="Scroll to top">
          ↑
        </button>
      )}
    </div>
  );
}

export default App;
