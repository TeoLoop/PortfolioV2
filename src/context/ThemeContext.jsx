import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import confetti from 'canvas-confetti';
import { isSoundMuted, toggleSound, playClickSound, playSuccessSound } from '../utils/sound';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [darkMode, setDarkMode] = useState(true);
  const [cyberMode, setCyberMode] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [soundMuted, setSoundMutedState] = useState(isSoundMuted());
  
  // Modals state
  const [isArcadeOpen, setIsArcadeOpen] = useState(false);
  const [isCopilotOpen, setIsCopilotOpen] = useState(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    try {
      localStorage.setItem('theme', darkMode ? 'dark' : 'light');
    } catch (e) {}
  }, [darkMode]);

  useEffect(() => {
    document.documentElement.classList.toggle('cyber-mode', cyberMode);
  }, [cyberMode]);

  const toggleTheme = useCallback(() => {
    playClickSound();
    setDarkMode(prev => !prev);
  }, []);

  const toggleCyberMode = useCallback(() => {
    playSuccessSound();
    setCyberMode(prev => {
      const next = !prev;
      if (next) {
        confetti({
          particleCount: 50,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#10b981', '#06b6d4', '#a855f7']
        });
      }
      return next;
    });
  }, []);

  const toggleSoundEffect = useCallback(() => {
    const nextMuted = toggleSound();
    setSoundMutedState(nextMuted);
  }, []);

  const triggerConfetti = useCallback((options = {}) => {
    playSuccessSound();
    confetti({
      particleCount: 80,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#10b981', '#3b82f6', '#f59e0b', '#ec4899', '#8b5cf6'],
      ...options
    });
  }, []);

  // Global keyboard shortcuts (Cmd+K / Ctrl+K, Escape)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        playClickSound();
        setIsCommandPaletteOpen(prev => !prev);
      } else if (e.key === 'Escape') {
        setIsCommandPaletteOpen(false);
        setIsArcadeOpen(false);
        setIsCopilotOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const value = {
    darkMode,
    toggleTheme,
    cyberMode,
    toggleCyberMode,
    activeSection,
    setActiveSection,
    soundMuted,
    toggleSoundEffect,
    triggerConfetti,
    isArcadeOpen,
    openArcade: () => { playClickSound(); setIsArcadeOpen(true); },
    closeArcade: () => setIsArcadeOpen(false),
    isCopilotOpen,
    openCopilot: () => { playClickSound(); setIsCopilotOpen(true); },
    closeCopilot: () => setIsCopilotOpen(false),
    isCommandPaletteOpen,
    openCommandPalette: () => { playClickSound(); setIsCommandPaletteOpen(true); },
    closeCommandPalette: () => setIsCommandPaletteOpen(false)
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};
