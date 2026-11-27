import React, { useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import MeliInteractiveStory from './components/MeliInteractiveStory';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { ThemeProvider } from './context/ThemeContext';
import './styles/globals.css';

const App = () => {
  useEffect(() => {
    // Subtle mouse position tracking for card spotlight reflections
    const handleMouseMove = (e) => {
      document.documentElement.style.setProperty('--mouse-x', `${e.clientX}px`);
      document.documentElement.style.setProperty('--mouse-y', `${e.clientY}px`);
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <ThemeProvider>
      <div className="app">
        <Header />
        
        <main>
          <Hero />
          <MeliInteractiveStory />
          <Experience />
          <Projects />
          <Skills />
          <Certifications />
          <Contact />
        </main>

        <Footer />
      </div>
    </ThemeProvider>
  );
};

export default App;
