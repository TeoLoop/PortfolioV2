import React, { useState } from 'react';
import { 
  Building2, 
  Cpu, 
  Database, 
  Network, 
  ShieldCheck, 
  Zap, 
  Layers, 
  ArrowRight, 
  CheckCircle2, 
  ExternalLink,
  GitBranch,
  Calendar,
  MapPin,
  Sparkles
} from 'lucide-react';
import { playClickSound, playAgentSound } from '../utils/sound';
import MeliAIVisualizer from './MeliAIVisualizer';
import '../styles/MeliDeepDiveSection.css';

const EXPERIENCES_HISTORY = [
  {
    company: 'Mercado Libre',
    role: 'Software Engineer · AI & Platform Architecture',
    period: '2024 - Presente',
    location: 'Montevideo, Uruguay (Híbrido)',
    type: 'Tiempo Completo',
    highlight: '2 Equipos Estratégicos · AI Embeddings · Loops Agénticos · SDD & TDD',
    isCurrentMeli: true
  },
  {
    company: 'Antel',
    role: 'Software Developer',
    period: '2023 - 2024',
    location: 'Montevideo, Uruguay',
    type: 'Tiempo Completo',
    highlight: 'Microservicios Java Spring Boot, React.js, Kubernetes & SolR',
    description: 'Desarrollo y mantenimiento de aplicaciones empresariales de alta disponibilidad con Java (Spring Boot) y React.js, aplicando principios de arquitectura de microservicios y despliegues modernos.',
    bullets: [
      'Lideré el diseño e implementación de pipelines CI/CD automatizados en Kubernetes y Docker.',
      'Desarrollo de APIs RESTful de alto rendimiento y optimización de datos con Solr y PostgreSQL.',
      'Participación activa en squads ágiles (Scrum) con foco en arquitectura escalable y rendimiento.'
    ],
    techs: ['Java', 'Spring Boot', 'React.js', 'Kubernetes', 'Docker', 'Solr', 'PostgreSQL', 'CI/CD']
  },
  {
    company: 'Codere',
    role: 'Implementador de Software',
    period: '2022 - 2023',
    location: 'Montevideo, Uruguay',
    type: 'Tiempo Completo',
    highlight: 'SQL Server, WebServices, Testing JMeter/Postman & Soporte Crítico',
    description: 'Implementación y soporte de soluciones corporativas, optimización de consultas SQL Server (15% de mejora en eficiencia) y automatización de pruebas funcionales y de carga con JMeter y SoapUI.',
    bullets: [
      'Optimización de consultas complejas en SQL Server y gestión de servidores de alta disponibilidad.',
      'Pruebas de estrés y funcionales con JMeter y Postman reduciendo incidentes en producción en un 25%.'
    ],
    techs: ['SQL Server', 'JavaScript', 'WebServices', 'JMeter', 'Postman', 'Windows Server']
  },
  {
    company: 'Freelance & Proyectos Corporativos',
    role: 'Full Stack & AI Engineer',
    period: '2021 - Presente',
    location: 'Remoto',
    type: 'Freelance',
    highlight: 'Renault (Cuento Kilómetros) · Soluciones Cloud a Medida',
    description: 'Diseño y desarrollo integral de soluciones fullstack con foco en innovación e inteligencia artificial.',
    bullets: [
      'Desarrollé la plataforma \'Cuento Kilómetros\' en conjunto directo con Renault, integrando IA para generación personalizada de audio-cuentos.',
      'Construcción de arquitecturas modernas en Next.js, React, Node.js y despliegues cloud.'
    ],
    techs: ['React', 'Next.js', 'Node.js', 'AI Audio APIs', 'Tailwind CSS', 'Vercel']
  }
];

export const MeliDeepDiveSection = () => {
  const [selectedExpIdx, setSelectedExpIdx] = useState(0);

  const handleSelectExp = (idx) => {
    playClickSound();
    setSelectedExpIdx(idx);
  };

  const currentExp = EXPERIENCES_HISTORY[selectedExpIdx];

  return (
    <section id="experience" className="meli-deep-section">
      <div className="container">
        {/* Section Header */}
        <div className="deep-section-header">
          <div className="deep-pill-header">
            <Cpu size={14} className="text-accent" />
            <span>TRAYECTORIA DE INGENIERÍA & ARQUITECTURA</span>
          </div>
          <h2 className="deep-main-heading">
            MERCADO LIBRE & TRAYECTORIA
          </h2>
          <p className="deep-main-sub">
            Arquitectura de sistemas distribuidos, inteligencia artificial a escala regional y microservicios de alto volumen.
          </p>
        </div>

        {/* Company Navigation Tabs */}
        <div className="exp-selector-bar">
          {EXPERIENCES_HISTORY.map((exp, idx) => (
            <button
              key={idx}
              className={`exp-select-btn ${selectedExpIdx === idx ? 'active' : ''} ${exp.isCurrentMeli ? 'meli-btn' : ''}`}
              onClick={() => handleSelectExp(idx)}
            >
              <div className="btn-company-row">
                <span className="btn-company-name">{exp.company}</span>
                {exp.isCurrentMeli && <span className="btn-ai-glow">AI CORE</span>}
              </div>
              <span className="btn-company-period">{exp.period}</span>
            </button>
          ))}
        </div>

        {/* Selected Experience Content */}
        {currentExp.isCurrentMeli ? (
          /* MERCADO LIBRE SHOWCASE HERO */
          <div className="meli-hero-showcase">
            <div className="meli-showcase-topbar">
              <div className="meli-badge-group">
                <span className="meli-flag-pill">🟡 MERCADO LIBRE LATAM</span>
                <span className="meli-role-pill">Software Engineer · AI & Platform</span>
              </div>
              <div className="meli-stats-quick">
                <span>⚡ Sub-30ms p99</span>
                <span>•</span>
                <span>💎 1536-D Vector Spaces</span>
                <span>•</span>
                <span>🛡️ 98%+ TDD & SDD</span>
              </div>
            </div>

            {/* 2 TEAMS ARCHITECTURE BREAKDOWN */}
            <div className="meli-two-teams-deck">
              <div className="team-deck-card team-deck-1">
                <div className="deck-card-top">
                  <div className="deck-icon-circle icon-cyan">
                    <Database size={22} />
                  </div>
                  <div>
                    <span className="deck-team-num">EQUIPO 01</span>
                    <h3 className="deck-team-title">Core AI Search & Semantic Discovery</h3>
                  </div>
                </div>
                <p className="deck-team-summary">
                  Revolución del motor de búsqueda de Mercado Libre: transición de indexación léxica estándar a <strong>espacios vectoriales densos</strong> de alta dimensionalidad (1536-D).
                  Implementación y optimización de <strong>pgvector & Qdrant</strong> para resolver queries ambiguas con algoritmos HNSW/IVFFlat, logrando tiempos de respuesta de consulta semántica sub-30ms para millones de productos.
                </p>
                <div className="deck-tech-chips">
                  <span>Vector Embeddings</span>
                  <span>pgvector</span>
                  <span>Qdrant</span>
                  <span>Cosine Similarity</span>
                  <span>Go (Golang)</span>
                  <span>Java Spring Boot</span>
                </div>
              </div>

              <div className="team-deck-card team-deck-2">
                <div className="deck-card-top">
                  <div className="deck-icon-circle icon-purple">
                    <Network size={22} />
                  </div>
                  <div>
                    <span className="deck-team-num">EQUIPO 02</span>
                    <h3 className="deck-team-title">Agentic Engineering & SOTA Models</h3>
                  </div>
                </div>
                <p className="deck-team-summary">
                  Ingeniería de vanguardia basada en <strong>loops agénticos autónomos</strong> con llamadas a herramientas (Tool Calling) y auto-reflexión.
                  Adopción estricta de <strong>Spec-Driven Development (SDD)</strong> y <strong>Test-Driven Development (TDD)</strong> para garantizar contratos invariantes, orquestando los últimos modelos del mundo (Claude 3.5, Gemini 1.5/2.0, DeepSeek, GPT-4o).
                </p>
                <div className="deck-tech-chips">
                  <span>Agentic Loops</span>
                  <span>SDD (Spec-Driven)</span>
                  <span>TDD Strict</span>
                  <span>Claude 3.5 & Gemini 2.0</span>
                  <span>DeepSeek & GPT-4o</span>
                  <span>Automated Evals</span>
                </div>
              </div>
            </div>

            {/* EMBEDDED INTERACTIVE VECTOR & AGENT SIMULATOR */}
            <MeliAIVisualizer />
          </div>
        ) : (
          /* OTHER EXPERIENCES (Antel, Codere, Freelance) */
          <div className="other-exp-card">
            <div className="other-exp-header">
              <div>
                <h3 className="other-role">{currentExp.role}</h3>
                <h4 className="other-company text-accent">@ {currentExp.company}</h4>
              </div>
              <div className="other-meta">
                <span><Calendar size={14} /> {currentExp.period}</span>
                <span><MapPin size={14} /> {currentExp.location}</span>
                <span className="other-type-pill">{currentExp.type}</span>
              </div>
            </div>

            <p className="other-desc">{currentExp.description}</p>

            <div className="other-bullets">
              <h5 className="other-bullets-title">Logros & Arquitectura:</h5>
              <ul>
                {currentExp.bullets.map((b, i) => (
                  <li key={i}>
                    <span className="bullet-arrow">▸</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="other-techs">
              {currentExp.techs.map((t, i) => (
                <span key={i} className="other-tech-tag">{t}</span>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default MeliDeepDiveSection;
