import React, { useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';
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
      
      const card = e.target.closest('.project-card, .cert-card, .stat-card, .code-snippet, .interest-item, .skill-chip, .btn, .meli-team-card, .pipeline-step');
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
        <Header />
        <CyberHUD />
        
        <main>
          <Hero />
          <About />
          <Experience />
          <Skills />
          <Projects />
          <Certifications />
          <Contact />
        </main>
        
        <Footer />

        {/* Global Interactive Elements */}
        <NeuralArcadeGame />
        <AICopilotModal />
        <CommandPalette />
        <FloatingAITrigger />
      </div>
    </ThemeProvider>
  );
};

export default App;
