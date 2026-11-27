import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { Activity, ShieldCheck, Zap, Database, Terminal, Cpu, X } from 'lucide-react';

export const CyberHUD = () => {
  const { cyberMode, toggleCyberMode } = useTheme();

  if (!cyberMode) return null;

  return (
    <div className="cyber-hud-bar">
      <div className="hud-content container">
        <div className="hud-badge">
          <span className="hud-pulse"></span>
          <span>CYBER TELEMETRY HUD ACTIVE</span>
        </div>

        <div className="hud-metrics">
          <div className="hud-stat">
            <Cpu size={14} className="text-accent" />
            <span>CORE: <strong>MERCADO LIBRE AI</strong></span>
          </div>
          <div className="hud-stat">
            <Database size={14} className="text-accent" />
            <span>VECTOR DB: <strong>PGVECTOR/QDRANT (1536-D)</strong></span>
          </div>
          <div className="hud-stat">
            <Zap size={14} className="text-accent" />
            <span>LATENCY: <strong>18ms</strong></span>
          </div>
          <div className="hud-stat">
            <ShieldCheck size={14} className="text-accent" />
            <span>TDD & SDD: <strong>100% VERIFIED</strong></span>
          </div>
        </div>

        <button 
          className="hud-close-btn" 
          onClick={toggleCyberMode}
          title="Desactivar Modo Cyber"
        >
          <X size={15} />
        </button>
      </div>
    </div>
  );
};

export default CyberHUD;
