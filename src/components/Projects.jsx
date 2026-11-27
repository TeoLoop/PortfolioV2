import React, { useState } from 'react';
import cuentokilometros from '../assets/cuentokilometros.png';
import nomadax from '../assets/nomadax.png';
import chatgo from '../assets/chatgo.png';
import authservice from '../assets/authservice.png';
import movies from '../assets/movies.png';
import shoppingcart from '../assets/shoppingcart.png';
import '../styles/Projects.css';

const FEATURED_PROJECT = {
  index: '01',
  client: 'RENAULT URUGUAY',
  year: '2024',
  title: 'Cuento Kilómetros',
  subtitle: 'Generación de relatos sonoros en tiempo real para viajes en ruta',
  description:
    'Producto web desarrollado en colaboración oficial con Renault. Permite a las familias configurar quiénes viajan a bordo, el destino y el modelo de vehículo Renault (Kwid, Duster, Arkana, Oroch) para sintetizar al instante un audio-cuento original adaptado al trayecto mediante modelos generativos de texto y voz.',
  image: cuentokilometros,
  stack: ['Next.js', 'React', 'Node.js', 'Generative Audio APIs', 'Tailwind CSS', 'Vercel'],
  liveUrl: 'https://cuentokilometros.com/'
};

const ARCHIVE_PROJECTS = [
  {
    index: '02',
    year: '2024',
    title: 'NomadaX',
    category: 'Fullstack · Reservas',
    description:
      'Plataforma de reserva de alojamientos temporales con gestión de disponibilidad, administración de inventario, autenticación y despliegue multi-contenedor.',
    image: nomadax,
    stack: ['Java (Spring Boot)', 'React', 'MySQL', 'Docker Compose'],
    githubUrl: 'https://github.com/TeoLoop/NomadaX'
  },
  {
    index: '03',
    year: '2024',
    title: 'Auth Microservice',
    category: 'Backend · Seguridad',
    description:
      'Servicio desacoplado de identidad, emisión y validación de JWT firmados, control de acceso basado en roles (RBAC) y persistencia en PostgreSQL.',
    image: authservice,
    stack: ['Java', 'Spring Boot', 'Spring Security', 'JWT', 'PostgreSQL'],
    githubUrl: 'https://github.com/TeoLoop'
  },
  {
    index: '04',
    year: '2023',
    title: 'ChatGo',
    category: 'Tiempo Real · WebSockets',
    description:
      'Sistema de mensajería instantánea orientado a eventos bidireccionales con salas concurrentes, presencia en vivo y cliente reactivo en Angular.',
    image: chatgo,
    stack: ['Node.js', 'Socket.IO', 'WebSockets', 'Angular'],
    githubUrl: 'https://github.com/TeoLoop/ChatGo'
  },
  {
    index: '05',
    year: '2023',
    title: 'Movie Discovery',
    category: 'Frontend · Catálogo',
    description:
      'Explorador cinematográfico asíncrono con búsqueda debounced, filtrado multicriterio y consumo de APIs REST.',
    image: movies,
    stack: ['React', 'REST API', 'CSS Modules'],
    githubUrl: 'https://github.com/TeoLoop'
  },
  {
    index: '06',
    year: '2023',
    title: 'Commerce State Engine',
    category: 'Frontend · Estado',
    description:
      'Motor de carrito e inventario con sincronización de stock local, filtros combinados y flujo de compra sin fricción.',
    image: shoppingcart,
    stack: ['React', 'JavaScript ES6+', 'CSS'],
    githubUrl: 'https://github.com/TeoLoop'
  }
];

const Projects = () => {
  const [selectedArchive, setSelectedArchive] = useState(0);

  return (
    <section id="projects" className="editorial-section">
      <div className="container">
        <div className="editorial-grid">
          <aside className="section-sidebar">
            <span className="section-index">§ 03 — Obra Seleccionada</span>
            <h2 className="section-title">Proyectos &amp; Producción</h2>
            <p className="section-note">
              Lanzamientos comerciales junto a marcas internacionales y repositorios de arquitectura abierta.
            </p>
          </aside>

          <div className="projects-body">
            {/* Featured Commercial Work: Renault */}
            <article className="featured-dossier">
              <div className="dossier-top-bar">
                <span className="dossier-ref">
                  CASO DESTACADO // {FEATURED_PROJECT.index} — {FEATURED_PROJECT.client}
                </span>
                <span className="dossier-year">{FEATURED_PROJECT.year}</span>
              </div>

              <div className="dossier-figure-wrap">
                <img
                  src={FEATURED_PROJECT.image}
                  alt={FEATURED_PROJECT.title}
                  className="dossier-img"
                />
              </div>

              <div className="dossier-content">
                <div className="dossier-header-row">
                  <div>
                    <h3 className="dossier-title">{FEATURED_PROJECT.title}</h3>
                    <p className="dossier-subtitle">{FEATURED_PROJECT.subtitle}</p>
                  </div>
                  <a
                    href={FEATURED_PROJECT.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ink"
                  >
                    cuentokilometros.com ↗
                  </a>
                </div>

                <p className="dossier-desc">{FEATURED_PROJECT.description}</p>

                <div className="dossier-stack">
                  {FEATURED_PROJECT.stack.map((item, i) => (
                    <span key={i} className="exp-tech-code">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </article>

            {/* Technical Archive Index with Preview */}
            <div className="archive-block">
              <div className="archive-block-header">
                <span className="archive-heading-mono">ARCHIVO DE REPOSITORIOS &amp; PROTOTIPOS (02 — 06)</span>
                <span className="archive-hint-mono">Selecciona una fila para previsualizar captura</span>
              </div>

              <div className="archive-split">
                <div className="archive-list">
                  {ARCHIVE_PROJECTS.map((proj, idx) => {
                    const isSelected = selectedArchive === idx;
                    return (
                      <div
                        key={proj.index}
                        className={`archive-row ${isSelected ? 'is-selected' : ''}`}
                        onMouseEnter={() => setSelectedArchive(idx)}
                        onClick={() => setSelectedArchive(idx)}
                      >
                        <div className="archive-row-head">
                          <span className="arch-idx">{proj.index}</span>
                          <h4 className="arch-title">{proj.title}</h4>
                          <span className="arch-cat">{proj.category}</span>
                          <a
                            href={proj.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="arch-link"
                            onClick={(e) => e.stopPropagation()}
                          >
                            GitHub ↗
                          </a>
                        </div>
                        <p className="arch-desc">{proj.description}</p>
                        <div className="arch-stack">
                          {proj.stack.map((t, i) => (
                            <span key={i}>{t}</span>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <figure className="archive-preview-pane">
                  <div className="preview-frame">
                    <img
                      src={ARCHIVE_PROJECTS[selectedArchive].image}
                      alt={ARCHIVE_PROJECTS[selectedArchive].title}
                      className="preview-img"
                    />
                  </div>
                  <figcaption className="preview-caption">
                    <span>
                      FIG. {ARCHIVE_PROJECTS[selectedArchive].index} —{' '}
                      {ARCHIVE_PROJECTS[selectedArchive].title}
                    </span>
                    <a
                      href={ARCHIVE_PROJECTS[selectedArchive].githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-link"
                    >
                      Ver repositorio ↗
                    </a>
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
