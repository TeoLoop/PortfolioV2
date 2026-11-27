import React, { useState } from 'react';
import { Calendar, MapPin, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import '../styles/Experience.css';

const EXPERIENCES = [
  {
    company: 'Mercado Libre',
    role: 'Software Engineer · AI & Platform Architecture',
    period: '2024 — Presente',
    location: 'Montevideo, Uruguay (Híbrido)',
    type: 'Tiempo completo',
    summary: 'Diseño e implementación de sistemas de Inteligencia Artificial de alta exigencia para la plataforma de comercio electrónico líder de América Latina. Trayectoria en 2 equipos de ingeniería estratégica:',
    pillars: [
      {
        title: 'Equipo 01: Búsqueda Semántica & Recuperación Vectorial',
        desc: 'Evolución del motor de búsqueda de Mercado Libre de coincidencia de texto a espacios vectoriales densos con embeddings. Implementación y optimización de bases de datos vectoriales (pgvector & Qdrant) con índices HNSW para búsqueda semántica masiva con latencias sub-30ms p99.'
      },
      {
        title: 'Equipo 02: Plataforma de Agentes Autónomos & Modelos SOTA',
        desc: 'Diseño de loops agénticos autónomos con llamadas estructuradas a herramientas (Tool Calling) y auto-reflexión. Orquestación de modelos de vanguardia (Claude, Gemini, DeepSeek) bajo rigurosas prácticas de Spec-Driven Development (SDD) y Test-Driven Development (TDD) con más del 95% de cobertura.'
      },
      {
        title: 'Arquitectura Backend & Microservicios a Escala',
        desc: 'Desarrollo de microservicios resilientes de baja latencia en Go y Java (Spring Boot), operando sobre clústeres Kubernetes con mensajería distribuida ante picos masivos de demanda en América Latina.'
      }
    ],
    technologies: ['Vector Embeddings', 'pgvector', 'Qdrant', 'Loops Agénticos', 'SDD & TDD', 'Claude 3.5 & Gemini', 'Go', 'Java (Spring Boot)', 'Kubernetes', 'Docker']
  },
  {
    company: 'Antel',
    role: 'Software Developer',
    period: '2023 — 2024',
    location: 'Montevideo, Uruguay',
    type: 'Tiempo completo',
    summary: 'Desarrollo y mantenimiento de aplicaciones empresariales de alta disponibilidad con microservicios Java (Spring Boot) y React.js.',
    achievements: [
      'Lideré el diseño e implementación de pipelines CI/CD automatizados para despliegues en Kubernetes y Docker.',
      'Desarrollo de APIs RESTful de alto rendimiento y optimización de datos con Solr y PostgreSQL.',
      'Participación activa en squads ágiles bajo estándares estrictos de testing y arquitectura limpia.'
    ],
    technologies: ['Java', 'Spring Boot', 'React.js', 'Kubernetes', 'Docker', 'Solr', 'PostgreSQL', 'CI/CD']
  },
  {
    company: 'Codere',
    role: 'Implementador de Software',
    period: '2022 — 2023',
    location: 'Montevideo, Uruguay',
    type: 'Tiempo completo',
    summary: 'Implementación y soporte de soluciones corporativas, optimización de consultas en bases de datos y control de calidad de software.',
    achievements: [
      'Optimización de consultas complejas en SQL Server mejorando la eficiencia transaccional en un 15%.',
      'Ejecución de pruebas funcionales y de carga con Postman, JMeter y SoapUI, reduciendo errores en producción.',
      'Gestión de infraestructura Windows Server asegurando alta disponibilidad operativa.'
    ],
    technologies: ['SQL Server', 'JavaScript', 'WebServices', 'Postman', 'JMeter', 'Windows Server']
  },
  {
    company: 'Freelance & Consultoría',
    role: 'Full Stack & AI Engineer',
    period: '2021 — Presente',
    location: 'Remoto',
    type: 'Freelance',
    summary: 'Desarrollo de soluciones fullstack a medida e integraciones de IA para marcas corporativas y clientes internacionales.',
    achievements: [
      'Diseñé y desarrollé la plataforma \'Cuento Kilómetros\' en conjunto directo con Renault, integrando IA para generación de audio-cuentos personalizados según ocupantes y modelo de auto.',
      'Construcción y despliegue de aplicaciones web de alto rendimiento en React, Next.js y Node.js.'
    ],
    technologies: ['React', 'Next.js', 'Node.js', 'AI Audio APIs', 'Tailwind CSS', 'Vercel']
  }
];

const Experience = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = EXPERIENCES[activeIdx];

  return (
    <section id="experience" className="apple-experience-section">
      <div className="container">
        <div className="section-header-block">
          <span className="section-tag">Trayectoria Profesional</span>
          <h2 className="section-headline">Experiencia & Arquitectura</h2>
          <p className="section-subhead">
            Construyendo software de misión crítica a escala masiva, liderando iniciativas de inteligencia artificial y microservicios resilientes.
          </p>
        </div>

        {/* Company Tab Switcher */}
        <div className="experience-tabs-strip">
          {EXPERIENCES.map((exp, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIdx(idx)}
              className={`exp-strip-tab ${activeIdx === idx ? 'active' : ''}`}
            >
              <span className="tab-company-title">{exp.company}</span>
              <span className="tab-period-subtitle">{exp.period}</span>
            </button>
          ))}
        </div>

        {/* Active Experience Card */}
        <div className="apple-card experience-detail-card">
          <div className="exp-card-header">
            <div>
              <h3 className="exp-role-title">{current.role}</h3>
              <div className="exp-company-subtitle">
                <span>{current.company}</span>
                <span className="divider">·</span>
                <span className="exp-type-tag">{current.type}</span>
              </div>
            </div>

            <div className="exp-meta-group">
              <span className="meta-text"><Calendar size={14} /> {current.period}</span>
              <span className="meta-text"><MapPin size={14} /> {current.location}</span>
            </div>
          </div>

          <p className="exp-summary-text">{current.summary}</p>

          {/* Pillars for Mercado Libre */}
          {current.pillars ? (
            <div className="exp-pillars-list">
              {current.pillars.map((pillar, i) => (
                <div key={i} className="pillar-item">
                  <div className="pillar-indicator">
                    <CheckCircle2 size={16} className="text-accent" />
                  </div>
                  <div>
                    <h4 className="pillar-heading">{pillar.title}</h4>
                    <p className="pillar-body">{pillar.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="exp-achievements-list">
              {current.achievements.map((ach, i) => (
                <div key={i} className="achievement-line">
                  <span className="ach-bullet">▸</span>
                  <span>{ach}</span>
                </div>
              ))}
            </div>
          )}

          {/* Tech tags */}
          <div className="exp-tech-strip">
            {current.technologies.map((t, i) => (
              <span key={i} className="tech-minimal-pill">{t}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
