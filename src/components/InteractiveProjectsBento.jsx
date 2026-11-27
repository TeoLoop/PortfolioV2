import React, { useState } from 'react';
import { ExternalLink, Github, Sparkles, Layers, ArrowUpRight, Radio, Volume2 } from 'lucide-react';
import { playClickSound } from '../utils/sound';
import cuentokilometros from '../assets/cuentokilometros.png';
import nomadax from '../assets/nomadax.png';
import chatgo from '../assets/chatgo.png';
import authservice from '../assets/authservice.png';
import movies from '../assets/movies.png';
import shoppingcart from '../assets/shoppingcart.png';
import '../styles/InteractiveProjectsBento.css';

const PROJECTS_DATA = [
  {
    id: 'renault',
    isHero: true,
    title: 'Cuento Kilómetros (Renault)',
    tagline: 'Plataforma oficial desarrollada en colaboración directa con Renault',
    desc: 'Sistema interactivo de generación de audio cuentos infantiles personalizados con Inteligencia Artificial. Los usuarios eligen los miembros de la familia y el modelo de su vehículo Renault (Kwid, Duster, Arkana, etc.), y el motor de IA genera historias dinámicas adaptadas al viaje familiar.',
    image: cuentokilometros,
    techs: ['React', 'Next.js', 'AI Audio Generation', 'Node.js', 'Tailwind CSS', 'Vercel'],
    category: 'ai',
    links: {
      live: 'https://cuentokilometros.com/'
    },
    metrics: 'Alianza Oficial · Generación IA en Tiempo Real'
  },
  {
    id: 'nomadax',
    title: 'NomadaX — Plataforma de Reservas',
    tagline: 'Arquitectura fullstack inspirada en Airbnb',
    desc: 'Plataforma completa de alojamientos temporales con panel de administración, gestión de inventario hotelero, autenticación robusta y Docker Compose para orquestación de servicios.',
    image: nomadax,
    techs: ['React', 'Java (Spring Boot)', 'MySQL', 'Docker Compose'],
    category: 'fullstack',
    links: {
      github: 'https://github.com/TeoLoop/NomadaX'
    }
  },
  {
    id: 'chatgo',
    title: 'ChatGo — Tiempo Real',
    tagline: 'Mensajería distribuida con WebSockets',
    desc: 'Aplicación de chat en tiempo real con canales concurrentes, arquitectura bidireccional basada en WebSockets y UI reactiva en Angular.',
    image: chatgo,
    techs: ['Angular', 'Node.js', 'Socket.IO', 'WebSockets'],
    category: 'fullstack',
    links: {
      github: 'https://github.com/TeoLoop/ChatGo'
    }
  },
  {
    id: 'authservice',
    title: 'Microservicio de Autenticación',
    tagline: 'Backend robusto con Spring Security y JWT',
    desc: 'Microservicio desacoplado de autenticación y autorización para ecosistemas de microservicios con tokens JWT cifrados y persistencia relacional.',
    image: authservice,
    techs: ['Java', 'Spring Boot', 'Spring Security', 'JWT', 'PostgreSQL'],
    category: 'backend',
    links: {
      github: 'https://github.com/TeoLoop'
    }
  },
  {
    id: 'movies',
    title: 'Movie Discovery Engine',
    tagline: 'Explorador y recomendador de cine',
    desc: 'Plataforma de catálogo cinematográfico con consumo de APIs asíncronas, filtrado avanzado y renderizado dinámico.',
    image: movies,
    techs: ['React', 'CSS3', 'REST API'],
    category: 'frontend',
    links: {
      github: 'https://github.com/TeoLoop'
    }
  },
  {
    id: 'shoppingcart',
    title: 'E-Commerce State Store',
    tagline: 'Simulación de checkout y carrito',
    desc: 'Simulación interactiva de carrito de compras con control de stock, persistencia local y filtros en tiempo real.',
    image: shoppingcart,
    techs: ['React', 'JavaScript', 'CSS Modules'],
    category: 'frontend',
    links: {
      github: 'https://github.com/TeoLoop'
    }
  }
];

export const InteractiveProjectsBento = () => {
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all' 
    ? PROJECTS_DATA 
    : PROJECTS_DATA.filter(p => p.category === filter || (filter === 'fullstack' && p.category === 'ai'));

  const handleFilter = (cat) => {
    playClickSound();
    setFilter(cat);
  };

  const heroProject = PROJECTS_DATA[0];

  return (
    <section id="projects" className="projects-bento-section">
      <div className="container">
        {/* Section Header */}
        <div className="projects-header-block">
          <div className="section-pill">
            <Sparkles size={14} className="text-accent" />
            <span>PORTFOLIO DE PROYECTOS & ALIANZAS</span>
          </div>
          <h2 className="projects-title">PROYECTOS SELECCIONADOS</h2>
          <p className="projects-subtitle">
            Desde plataformas con Inteligencia Artificial desarrolladas junto a gigantes como <strong>Renault</strong>, hasta microservicios distribuidos de alta concurrencia.
          </p>

          {/* Filters */}
          <div className="projects-filter-pills">
            <button className={`filter-btn ${filter === 'all' ? 'active' : ''}`} onClick={() => handleFilter('all')}>Todos</button>
            <button className={`filter-btn ${filter === 'ai' ? 'active' : ''}`} onClick={() => handleFilter('ai')}>IA & Audio</button>
            <button className={`filter-btn ${filter === 'fullstack' ? 'active' : ''}`} onClick={() => handleFilter('fullstack')}>Full Stack & Backend</button>
            <button className={`filter-btn ${filter === 'frontend' ? 'active' : ''}`} onClick={() => handleFilter('frontend')}>Frontend</button>
          </div>
        </div>

        {/* FEATURED HERO PROJECT: RENAULT CUENTO KILOMETROS */}
        {(filter === 'all' || filter === 'ai') && (
          <div className="hero-project-card">
            <div className="hero-project-content">
              <div className="hero-project-tagline">
                <span className="live-sparkle-dot"></span>
                <span>PARTNERSHIP DESTACADO · RENAULT</span>
              </div>
              <h3 className="hero-project-title">{heroProject.title}</h3>
              <p className="hero-project-desc">{heroProject.desc}</p>

              <div className="hero-project-features">
                <span className="feature-pill"><Radio size={13} /> Generación de Audio con IA</span>
                <span className="feature-pill"><Volume2 size={13} /> Catálogo de Modelos Renault</span>
                <span className="feature-pill">🏎️ Kwid, Duster, Arkana</span>
              </div>

              <div className="hero-project-techs">
                {heroProject.techs.map((t, i) => (
                  <span key={i} className="tech-badge">{t}</span>
                ))}
              </div>

              <div className="hero-project-cta">
                <a href={heroProject.links.live} target="_blank" rel="noopener noreferrer" className="btn-visit-hero">
                  <span>Visitar Plataforma En Vivo</span>
                  <ExternalLink size={16} />
                </a>
              </div>
            </div>

            <div className="hero-project-visual">
              <img src={heroProject.image} alt={heroProject.title} className="hero-project-img" />
            </div>
          </div>
        )}

        {/* PROJECTS GRID */}
        <div className="projects-regular-grid">
          {filtered.filter(p => !p.isHero).map((proj) => (
            <div key={proj.id} className="project-grid-card">
              <div className="grid-card-img-wrap">
                <img src={proj.image} alt={proj.title} className="grid-card-img" />
              </div>

              <div className="grid-card-body">
                <h4 className="grid-card-title">{proj.title}</h4>
                <p className="grid-card-tagline">{proj.tagline}</p>
                <p className="grid-card-desc">{proj.desc}</p>

                <div className="grid-card-techs">
                  {proj.techs.map((t, i) => (
                    <span key={i} className="grid-tech-pill">{t}</span>
                  ))}
                </div>

                <div className="grid-card-footer">
                  {proj.links.github && (
                    <a href={proj.links.github} target="_blank" rel="noopener noreferrer" className="grid-link-btn">
                      <Github size={15} />
                      <span>Código</span>
                    </a>
                  )}
                  {proj.links.live && (
                    <a href={proj.links.live} target="_blank" rel="noopener noreferrer" className="grid-link-btn live-btn">
                      <span>Ver Demo</span>
                      <ExternalLink size={15} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InteractiveProjectsBento;
