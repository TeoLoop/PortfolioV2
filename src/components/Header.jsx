import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import '../styles/Header.css';

const Header = () => {
  const { darkMode, toggleTheme, activeSection, setActiveSection } = useTheme();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mvdTime, setMvdTime] = useState('');

  const navItems = [
    { id: 'meli-story', num: '01', label: 'Mercado Libre' },
    { id: 'experience', num: '02', label: 'Trayectoria' },
    { id: 'projects', num: '03', label: 'Proyectos' },
    { id: 'skills', num: '04', label: 'Stack' },
    { id: 'contact', num: '05', label: 'Contacto' }
  ];

  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date();
        const formatter = new Intl.DateTimeFormat('es-UY', {
          timeZone: 'America/Montevideo',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false
        });
        setMvdTime(formatter.format(now));
      } catch {
        setMvdTime('UTC-3');
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(id);
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header className="editorial-header">
      <div className="container header-inner">
        <div className="header-left">
          <button
            type="button"
            className="brand-mark"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <span className="brand-author">Mateo López</span>
            <span className="brand-sep">/</span>
            <span className="brand-loc">MVD {mvdTime && `· ${mvdTime}`}</span>
          </button>
        </div>

        <nav className="header-nav-desktop" aria-label="Navegación principal">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollTo(item.id)}
              className={`header-link ${activeSection === item.id ? 'is-active' : ''}`}
            >
              <span className="link-num">{item.num}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="header-right">
          <button
            type="button"
            onClick={toggleTheme}
            className="theme-switch-txt"
            aria-label="Cambiar tema de color"
          >
            [{darkMode ? 'Papel' : 'Carbón'}]
          </button>

          <a href="/MateoLopezCV.pdf" download className="cv-index-link">
            CV.pdf ↗
          </a>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="mobile-toggle-btn"
            aria-label="Abrir menú"
          >
            {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="header-mobile-drawer">
          <div className="container mobile-drawer-inner">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                className="mobile-drawer-link"
              >
                <span className="link-num">{item.num}</span>
                <span>{item.label}</span>
              </button>
            ))}
            <div className="mobile-drawer-footer">
              <a href="/MateoLopezCV.pdf" download className="cv-index-link">
                Descargar CV (PDF) ↗
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
