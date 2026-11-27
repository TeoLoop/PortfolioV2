import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Terminal, 
  Gamepad2, 
  Bot, 
  Zap, 
  Download, 
  Mail, 
  Sun, 
  Moon, 
  ExternalLink,
  Code,
  Briefcase,
  Layers,
  Sparkles
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { playClickSound, playSuccessSound } from '../utils/sound';
import '../styles/CommandPalette.css';

export const CommandPalette = () => {
  const { 
    isCommandPaletteOpen, 
    closeCommandPalette, 
    openArcade, 
    openCopilot, 
    toggleCyberMode, 
    toggleTheme, 
    darkMode,
    triggerConfetti 
  } = useTheme();

  const [query, setQuery] = useState('');

  useEffect(() => {
    if (isCommandPaletteOpen) {
      setQuery('');
    }
  }, [isCommandPaletteOpen]);

  if (!isCommandPaletteOpen) return null;

  const scrollTo = (id) => {
    closeCommandPalette();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const actions = [
    {
      category: 'Inteligencia Artificial & Experiencia',
      items: [
        {
          id: 'meli-ai',
          title: 'Explorar Arquitectura AI Mercado Libre',
          desc: 'Embeddings, Vector DBs, 2 Equipos, SDD & TDD',
          icon: Zap,
          action: () => scrollTo('experience')
        },
        {
          id: 'copilot',
          title: 'Abrir Mateo AI Copilot',
          desc: 'Chatear con el agente sobre proyectos y tech stack',
          icon: Bot,
          action: () => { closeCommandPalette(); openCopilot(); }
        },
        {
          id: 'arcade',
          title: 'Jugar Minijuego: Neural Runner 2099',
          desc: 'Atrapa embeddings, esquiva alucinaciones en el arcade',
          icon: Gamepad2,
          action: () => { closeCommandPalette(); openArcade(); }
        }
      ]
    },
    {
      category: 'Navegación Rápida',
      items: [
        { id: 'nav-home', title: 'Inicio / Hero', desc: 'Presentación e introducción', icon: Sparkles, action: () => scrollTo('home') },
        { id: 'nav-about', title: 'Sobre Mí', desc: 'Trayectoria y estadísticas', icon: Code, action: () => scrollTo('about') },
        { id: 'nav-exp', title: 'Experiencia Profesional', desc: 'Mercado Libre, Antel, Codere', icon: Briefcase, action: () => scrollTo('experience') },
        { id: 'nav-skills', title: 'Habilidades Técnicas', desc: 'Generative AI, Backend, DevOps, DB', icon: Layers, action: () => scrollTo('skills') },
        { id: 'nav-proj', title: 'Proyectos Destacados', desc: 'Cuento Kilómetros (Renault), NomadaX, etc.', icon: Terminal, action: () => scrollTo('projects') },
        { id: 'nav-contact', title: 'Contacto Directo', desc: 'Enviar mensaje o coordinar reunión', icon: Mail, action: () => scrollTo('contact') }
      ]
    },
    {
      category: 'Herramientas & Efectos',
      items: [
        {
          id: 'cyber-mode',
          title: 'Activar / Desactivar Modo Cyber Matrix',
          desc: 'Modo desarrollador de alta tecnología con telemetría HUD',
          icon: Terminal,
          action: () => { closeCommandPalette(); toggleCyberMode(); }
        },
        {
          id: 'theme-toggle',
          title: darkMode ? 'Cambiar a Modo Claro' : 'Cambiar a Modo Oscuro',
          desc: 'Alternar tema de la interfaz',
          icon: darkMode ? Sun : Moon,
          action: () => { toggleTheme(); closeCommandPalette(); }
        },
        {
          id: 'confetti',
          title: 'Celebrar con Confeti',
          desc: '¡Lanzar fuegos artificiales de confeti!',
          icon: Sparkles,
          action: () => { closeCommandPalette(); triggerConfetti(); }
        },
        {
          id: 'download-cv',
          title: 'Descargar Curriculum Vitae (PDF)',
          desc: 'Descargar archivo MateoLopezCV.pdf',
          icon: Download,
          action: () => {
            closeCommandPalette();
            const a = document.createElement('a');
            a.href = '/MateoLopezCV.pdf';
            a.download = 'MateoLopezCV.pdf';
            a.click();
          }
        }
      ]
    }
  ];

  const filtered = actions.map(group => ({
    ...group,
    items: group.items.filter(item => 
      item.title.toLowerCase().includes(query.toLowerCase()) || 
      item.desc.toLowerCase().includes(query.toLowerCase())
    )
  })).filter(group => group.items.length > 0);

  return (
    <div className="cmd-overlay" onClick={closeCommandPalette}>
      <div className="cmd-modal" onClick={e => e.stopPropagation()}>
        {/* Search Input Bar */}
        <div className="cmd-input-wrap">
          <Search size={18} className="cmd-search-icon" />
          <input
            type="text"
            className="cmd-input"
            placeholder="Escribe un comando o busca una sección... (ej: 'IA', 'juego', 'meli')"
            value={query}
            onChange={e => setQuery(e.target.value)}
            autoFocus
          />
          <kbd className="cmd-esc-kbd">ESC</kbd>
        </div>

        {/* Results List */}
        <div className="cmd-list">
          {filtered.length === 0 ? (
            <div className="cmd-empty">No se encontraron comandos para "{query}"</div>
          ) : (
            filtered.map((group, gIdx) => (
              <div key={gIdx} className="cmd-group">
                <div className="cmd-group-title">{group.category}</div>
                {group.items.map(item => {
                  const Icon = item.icon;
                  return (
                    <div 
                      key={item.id} 
                      className="cmd-item"
                      onClick={() => { playClickSound(); item.action(); }}
                    >
                      <div className="cmd-item-icon">
                        <Icon size={18} />
                      </div>
                      <div className="cmd-item-info">
                        <div className="cmd-item-title">{item.title}</div>
                        <div className="cmd-item-desc">{item.desc}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ))
          )}
        </div>

        {/* Footer shortcuts helper */}
        <div className="cmd-footer">
          <span>Navegar con ratón o <strong>Enter</strong></span>
          <span>Tip: Presiona <strong>⌘K / Ctrl+K</strong> en cualquier lugar</span>
        </div>
      </div>
    </div>
  );
};

export default CommandPalette;
