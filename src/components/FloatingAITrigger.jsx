import React from 'react';
import { Bot, Gamepad2, Sparkles, Terminal } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { playClickSound } from '../utils/sound';

export const FloatingAITrigger = () => {
  const { openCopilot, openArcade, isCopilotOpen, isArcadeOpen, toggleCyberMode, cyberMode } = useTheme();

  if (isCopilotOpen || isArcadeOpen) return null;

  return (
    <div className="floating-triggers-container">
      {/* Mini-Game Quick Trigger */}
      <button 
        className="floating-pill-btn arcade-trigger"
        onClick={() => { playClickSound(); openArcade(); }}
        title="Jugar Minijuego Neural Runner 2099"
      >
        <Gamepad2 size={16} className="arcade-icon-pulse" />
        <span className="pill-text">Arcade</span>
      </button>

      {/* Cyber Mode Switcher */}
      <button
        className={`floating-pill-btn cyber-trigger ${cyberMode ? 'cyber-on' : ''}`}
        onClick={() => { playClickSound(); toggleCyberMode(); }}
        title="Alternar Modo Cyber / Matrix"
      >
        <Terminal size={15} />
        <span className="pill-text">{cyberMode ? 'Cyber: ON' : 'Cyber'}</span>
      </button>

      {/* Main AI Copilot Trigger */}
      <button 
        className="floating-pill-btn copilot-trigger"
        onClick={() => { playClickSound(); openCopilot(); }}
        title="Hablar con Teo AI Agent"
      >
        <div className="copilot-dot-indicator"></div>
        <Bot size={17} />
        <span className="pill-text font-bold">Teo AI</span>
        <Sparkles size={13} className="sparkle-rot" />
      </button>
    </div>
  );
};

export default FloatingAITrigger;
