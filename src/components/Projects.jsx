import React, { useState } from 'react';
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react';
import cuentokilometros from '../assets/cuentokilometros.png';
import nomadax from '../assets/nomadax.png';
import chatgo from '../assets/chatgo.png';
import authservice from '../assets/authservice.png';
import movies from '../assets/movies.png';
import shoppingcart from '../assets/shoppingcart.png';
import '../styles/Projects.css';

const PROJECTS = [
  {
    id: 'renault',
    isHero: true,
    title: 'Cuento Kilómetros (Renault)',
    tagline: 'Colaboración oficial con Renault · Generación de Audio con IA',
    description: 'Plataforma web interactiva desarrollada en colaboración directa con Renault. Diseñada para transformar los viajes familiares mediante Inteligencia Artificial: los usuarios configuran los ocupantes del vehículo y seleccionan su modelo de auto Renault (Kwid, Duster, Arkana), generando al instante audio-cuentos infantiles personalizados en tiempo real.',
    image: cuentokilometros,
    technologies: ['React', 'Next.js', 'AI Audio APIs', 'Node.js', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://cuentokilometros.com/'
  },
  {
    id: 'nomadax',
    title: 'NomadaX — Plataforma de Alojamientos',
    tagline: 'Inspirada en Airbnb · Arquitectura Fullstack',
    description: 'Plataforma integral de reservas de hospedaje temporal con panel de administración, gestión de inventario, procesamiento seguro y contenedorización con Docker Compose.',
    image: nomadax,
    technologies: ['React', 'Java (Spring Boot)', 'MySQL', 'Docker Compose'],
    githubUrl: 'https://github.com/TeoLoop/NomadaX'
  },
  {
    id: 'chatgo',
    title: 'ChatGo — Mensajería en Tiempo Real',
    tagline: 'Arquitectura concurrente con WebSockets',
    description: 'Aplicación de chat interactiva con canales concurrentes, arquitectura orientada a eventos bidireccionales y frontend reactivo en Angular.',
    image: chatgo,
    technologies: ['Angular', 'Node.js', 'Socket.IO', 'WebSockets'],
    githubUrl: 'https://github.com/TeoLoop/ChatGo'
  },
  {
    id: 'authservice',
    title: 'Microservicio de Autenticación',
    tagline: 'Seguridad desacoplada con Spring Security y JWT',
    description: 'Microservicio desacoplado de autenticación y autorización para ecosistemas de microservicios con tokens JWT cifrados y persistencia relacional.',
    image: authservice,
    technologies: ['Java', 'Spring Boot', 'Spring Security', 'JWT', 'PostgreSQL'],
    githubUrl: 'https://github.com/TeoLoop'
  },
  {
    id: 'movies',
    title: 'Movie Discovery',
    tagline: 'Catálogo asíncrono y recomendaciones',
    description: 'Plataforma de exploración cinematográfica con consumo de APIs asíncronas, filtrado avanzado y renderizado dinámico.',
    image: movies,
    technologies: ['React', 'REST API', 'CSS Modules'],
    githubUrl: 'https://github.com/TeoLoop'
  },
  {
    id: 'shoppingcart',
    title: 'E-Commerce State Store',
    tagline: 'Gestor de estado y checkout interactivo',
    description: 'Simulación de e-commerce con catálogo interactivo, filtros dinámicos, gestión de stock y persistencia de carrito.',
    image: shoppingcart,
    technologies: ['React', 'JavaScript', 'CSS3'],
    githubUrl: 'https://github.com/TeoLoop'
  }
];

const Projects = () => {
  const heroProject = PROJECTS.find(p => p.isHero);
  const regularProjects = PROJECTS.filter(p => !p.isHero);

  return (
    <section id="projects" className="apple-projects-section">
      <div className="container">
        <div className="section-header-block">
          <span className="section-tag">Proyectos Seleccionados</span>
          <h2 className="section-headline">Casos de Éxito & Soluciones</h2>
          <p className="section-subhead">
            Desde colaboraciones corporativas con marcas internacionales como <strong>Renault</strong>, hasta microservicios y plataformas escalables.
          </p>
        </div>

        {/* HERO PROJECT: RENAULT */}
        {heroProject && (
          <div className="apple-card hero-project-display">
            <div className="hero-proj-info">
              <span className="hero-proj-tag">{heroProject.tagline}</span>
              <h3 className="hero-proj-title">{heroProject.title}</h3>
              <p className="hero-proj-desc">{heroProject.description}</p>

              <div className="hero-proj-techs">
                {heroProject.technologies.map((t, i) => (
                  <span key={i} className="proj-tech-pill">{t}</span>
                ))}
              </div>

              <div className="hero-proj-actions">
                <a
                  href={heroProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-apple-primary"
                >
                  <span>Visitar Plataforma</span>
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </div>

            <div className="hero-proj-image-box">
              <img src={heroProject.image} alt={heroProject.title} className="hero-proj-img" />
            </div>
          </div>
        )}

        {/* REGULAR PROJECTS GRID */}
        <div className="projects-apple-grid">
          {regularProjects.map((project) => (
            <div key={project.id} className="apple-card project-apple-card">
              <div className="card-media-wrap">
                <img src={project.image} alt={project.title} className="card-media-img" />
              </div>

              <div className="card-details-wrap">
                <span className="card-tagline">{project.tagline}</span>
                <h4 className="card-title">{project.title}</h4>
                <p className="card-description">{project.description}</p>

                <div className="card-tech-strip">
                  {project.technologies.map((tech, i) => (
                    <span key={i} className="proj-tech-pill">{tech}</span>
                  ))}
                </div>

                <div className="card-action-bar">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="card-link-item"
                    >
                      <Github size={15} />
                      <span>Ver Código</span>
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="card-link-item live-link"
                    >
                      <span>Ver Proyecto</span>
                      <ArrowUpRight size={14} />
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

export default Projects;
