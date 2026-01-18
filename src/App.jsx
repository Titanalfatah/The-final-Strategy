import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Story from './components/Story';
import Features from './components/Features';
import UnitPreview from './components/UnitPreview';
import CTA from './components/CTA';
import Footer from './components/Footer';
import BridgeGame from './components/BridgeGame';
import FortGame from './components/FortGame';
import KingGame from './components/KingGame';
import WarCouncilGame from './components/WarCouncilGame';
import ExecutiveGame from './components/ExecutiveGame';

function App() {
  const [currentScreen, setCurrentScreen] = useState('landing');

  const handlePlayGame = () => {
    setCurrentScreen('bridge');
    window.scrollTo(0, 0);
  };

  const handleNextGame = () => {
    setCurrentScreen('fort');
    window.scrollTo(0, 0);
  };

  const handleFinalGame = () => {
    setCurrentScreen('king');
    window.scrollTo(0, 0);
  };

  const handleGame4 = () => {
    setCurrentScreen('negotiation');
    window.scrollTo(0, 0);
  };

  const handleGame5 = () => {
    setCurrentScreen('executive');
    window.scrollTo(0, 0);
  };

  const handleBackToMenu = () => {
    setCurrentScreen('landing');
  };

  return (
    <div className="bg-game-black min-h-screen text-game-text font-body selection:bg-game-crimson selection:text-white">
      {currentScreen === 'bridge' && (
        <BridgeGame onBack={handleBackToMenu} onWin={handleNextGame} />
      )}

      {currentScreen === 'fort' && (
        <FortGame onBack={handleBackToMenu} onWin={handleFinalGame} />
      )}

      {currentScreen === 'king' && (
        <KingGame onBack={handleBackToMenu} onWin={handleGame4} />
      )}

      {currentScreen === 'negotiation' && (
        <WarCouncilGame onBack={handleBackToMenu} onWin={handleGame5} />
      )}

      {currentScreen === 'executive' && (
        <ExecutiveGame onBack={handleBackToMenu} onWin={handleBackToMenu} />
      )}


      {currentScreen === 'landing' && (
        <>
          <Navbar onPlay={handlePlayGame} />
          <Hero onPlay={handlePlayGame} />
          <Story />
          <Features />
          <UnitPreview />
          <CTA onPlay={handlePlayGame} />
          <Footer />
        </>
      )}
    </div>
  );
}

export default App;
