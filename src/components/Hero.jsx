import React from 'react';
import { ArrowDown, Download, ArrowUpRight, ShieldCheck, Database, Zap, Cpu } from 'lucide-react';
import FotoPerfil from '../assets/FP.jpg';
import '../styles/Hero.css';

const Hero = () => {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="about" className="apple-hero-section">
      <div className="container">
        <div className="hero-layout">
          {/* Text Content */}
          <div className="hero-copy">
            <div className="hero-eyebrow">
              <span className="live-dot"></span>
              <span>Software Engineer · Mercado Libre</span>
            </div>

            <h1 className="hero-title">
              Diseñando sistemas inteligentes y arquitecturas a escala.
            </h1>

            <p className="hero-description">
              Ingeniero de Software en <strong>Mercado Libre</strong> con trayectoria en <strong>2 equipos estratégicos</strong>. 
              Especializado en la construcción de motores de búsqueda semántica con <strong>embeddings vectoriales (1536-D)</strong>, 
              bases de datos vectoriales (<strong>pgvector & Qdrant</strong>) con retrieval sub-30ms, y <strong>loops agénticos autónomos</strong> orquestando 
              los últimos modelos fundacionales (Claude 3.5, Gemini 2.0, DeepSeek) bajo rigurosidad de <strong>Spec-Driven Development (SDD)</strong> y <strong>Test-Driven Development (TDD)</strong> en <strong>Go y Java Spring Boot</strong>.
            </p>

            <div className="hero-cta-group">
              <button onClick={() => scrollTo('projects')} className="btn-apple-primary">
                Ver Proyectos
              </button>
              <a href="/MateoLopezCV.pdf" download className="btn-apple-secondary">
                <Download size={16} />
                <span>Descargar CV</span>
              </a>
            </div>

            {/* Subtle Metrics Row */}
            <div className="hero-metrics-strip">
              <div className="metric-pill">
                <Database size={15} className="metric-icon" />
                <span>Bases de Datos Vectoriales</span>
              </div>
              <div className="metric-pill">
                <Zap size={15} className="metric-icon" />
                <span>Loops Agénticos Autónomos</span>
              </div>
              <div className="metric-pill">
                <ShieldCheck size={15} className="metric-icon" />
                <span>Metodología SDD & TDD</span>
              </div>
              <div className="metric-pill">
                <Cpu size={15} className="metric-icon" />
                <span>Go & Java Spring Boot</span>
              </div>
            </div>
          </div>

          {/* Portrait Photo */}
          <div className="hero-visual-wrap">
            <div className="portrait-frame">
              <img src={FotoPerfil} alt="Mateo López" className="portrait-image" />
              <div className="portrait-caption">
                <span className="caption-name">Mateo López</span>
                <span className="caption-role">Software Engineer · Montevideo</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
