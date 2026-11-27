import React from 'react';
import { Download, ArrowUpRight, Github, Linkedin, Mail, MapPin, Sparkles } from 'lucide-react';
import FotoPerfil from '../assets/FP.jpg';
import '../styles/Hero.css';

const Hero = () => {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="about" className="bespoke-hero-section">
      <div className="container">
        {/* Status bar */}
        <div className="hero-status-bar">
          <div className="status-location">
            <MapPin size={14} className="text-accent" />
            <span>Montevideo, Uruguay</span>
          </div>
          <span className="status-divider">·</span>
          <div className="status-role">
            <span className="live-pulse-dot"></span>
            <span>Software Engineer en Mercado Libre</span>
          </div>
        </div>

        <div className="hero-grid">
          {/* Main Hero Copy */}
          <div className="hero-content-col">
            <h1 className="hero-headline">
              Construyendo software e inteligencia artificial a escala.
            </h1>

            <p className="hero-lead">
              Hola, soy <strong>Mateo López</strong>. Trabajo en <strong>Mercado Libre</strong>, en el corazón de los sistemas de IA y búsqueda semántica de la plataforma líder de comercio electrónico en América Latina.
            </p>

            <p className="hero-body">
              A lo largo de mi trayectoria he pasado por <strong>2 equipos estratégicos</strong> en MELI: desde el diseño de espacios vectoriales densos y bases de datos vectoriales (pgvector & Qdrant) para búsqueda y recuperación semántica de alta fidelidad, hasta la arquitectura de plataformas para <strong>loops agénticos autónomos</strong> orquestando los modelos más avanzados del mundo.
            </p>

            <p className="hero-body">
              Me apasiona la ingeniería rigurosa: especificaciones claras con <strong>Spec-Driven Development (SDD)</strong>, código validado al milímetro con <strong>Test-Driven Development (TDD)</strong> y microservicios de baja latencia construidos en <strong>Go y Java Spring Boot</strong>.
            </p>

            {/* CTAs & Socials */}
            <div className="hero-actions-row">
              <button onClick={() => scrollTo('meli-story')} className="btn-primary">
                <span>Ver Arquitectura MELI</span>
                <ArrowUpRight size={16} />
              </button>

              <a href="/MateoLopezCV.pdf" download className="btn-secondary">
                <Download size={16} />
                <span>Descargar CV</span>
              </a>

              <div className="hero-social-links">
                <a 
                  href="https://www.linkedin.com/in/lopezmateo/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="social-btn" 
                  aria-label="LinkedIn"
                  title="LinkedIn de Mateo"
                >
                  <Linkedin size={18} />
                </a>
                <a 
                  href="https://github.com/TeoLoop" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="social-btn" 
                  aria-label="GitHub"
                  title="GitHub de Mateo"
                >
                  <Github size={18} />
                </a>
                <a 
                  href="mailto:matelopez2830@gmail.com" 
                  className="social-btn" 
                  aria-label="Email"
                  title="Enviar correo"
                >
                  <Mail size={18} />
                </a>
              </div>
            </div>
          </div>

          {/* Portrait Photo */}
          <div className="hero-portrait-col">
            <div className="portrait-card">
              <div className="portrait-image-wrapper">
                <img src={FotoPerfil} alt="Mateo López" className="portrait-img" />
              </div>
              <div className="portrait-meta-badge">
                <div className="badge-text-block">
                  <span className="badge-name">Mateo López</span>
                  <span className="badge-title">Software Engineer · AI & Systems</span>
                </div>
                <div className="badge-company-tag">Mercado Libre</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
