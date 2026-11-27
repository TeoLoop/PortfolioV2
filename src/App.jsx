import React, { useEffect } from 'react';
import Header from './components/Header';
import HeroBento from './components/HeroBento';
import AIAgentConsole from './components/AIAgentConsole';
import MeliDeepDiveSection from './components/MeliDeepDiveSection';
import InteractiveProjectsBento from './components/InteractiveProjectsBento';
import InteractiveTechRadar from './components/InteractiveTechRadar';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';
import NeuralBackground from './components/NeuralBackground';
import CyberHUD from './components/CyberHUD';
import NeuralArcadeGame from './components/NeuralArcadeGame';
import AICopilotModal from './components/AICopilotModal';
import CommandPalette from './components/CommandPalette';
import FloatingAITrigger from './components/FloatingAITrigger';
import { ThemeProvider } from './context/ThemeContext';
import './styles/globals.css';

const App = () => {
  useEffect(() => {
    let mouseActive = false;
    const handleMouseMove = (e) => {
      if (!mouseActive) {
        document.body.classList.add('mouse-active');
        mouseActive = true;
      }
      document.documentElement.style.setProperty('--mouse-x', `${e.clientX}px`);
      document.documentElement.style.setProperty('--mouse-y', `${e.clientY}px`);
      
      const card = e.target.closest('.bento-card, .team-deck-card, .project-grid-card, .hero-project-card, .matrix-skill-item, .stat-card, .btn');
      if (card) {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--card-mouse-x', `${x}px`);
        card.style.setProperty('--card-mouse-y', `${y}px`);
      }
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <ThemeProvider>
      <div className="app">
        {/* Subtle Constellation Vector Particle Background */}
        <NeuralBackground />

        {/* Global Navigation and Cyber HUD */}
        <Header />
        <CyberHUD />

        {/* Main Transformed Experience */}
        <main style={{ position: 'relative', zIndex: 1 }}>
          <HeroBento />
          <div className="container">
            <AIAgentConsole />
          </div>
          <MeliDeepDiveSection />
          <InteractiveProjectsBento />
          <InteractiveTechRadar />
          <Certifications />
          <Contact />
        </main>

        <Footer />

        {/* Modals & Floating Triggers */}
        <NeuralArcadeGame />
        <AICopilotModal />
        <CommandPalette />
        <FloatingAITrigger />
      </div>
    </ThemeProvider>
  );
};

export default App;
