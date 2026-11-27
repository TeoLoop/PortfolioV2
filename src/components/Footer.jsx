import React from 'react';
import '../styles/Footer.css';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="colophon-footer">
      <div className="container colophon-inner">
        <div className="colophon-left">
          <span className="colophon-author">Mateo López</span>
          <span className="colophon-sep">—</span>
          <span className="colophon-note">
            Software Engineer @ Mercado Libre · Montevideo, UY
          </span>
        </div>

        <div className="colophon-right">
          <span className="colophon-type">
            Compuesto en Instrument Serif, Inter &amp; JetBrains Mono
          </span>
          <button type="button" onClick={scrollToTop} className="top-jump-btn">
            ↑ Inicio
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
