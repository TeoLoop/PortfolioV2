import React from 'react';
import '../styles/Experience.css';

const EXPERIENCES = [
  {
    period: '2024 — PRESENTE',
    company: 'Mercado Libre',
    role: 'Software Engineer · AI & Platform Architecture',
    location: 'Montevideo, UY (Híbrido)',
    summary:
      'Ingeniería de sistemas distribuidos e inteligencia artificial en dos equipos estratégicos de la plataforma de comercio electrónico más grande de América Latina.',
    notes: [
      {
        label: 'Recuperación Semántica',
        text: 'Transición de búsqueda léxica a espacios vectoriales densos. Diseño y optimización de índices HNSW en pgvector y Qdrant para recuperación de alta fidelidad con latencias p99 < 30ms.'
      },
      {
        label: 'Plataforma Agéntica',
        text: 'Arquitectura de loops agénticos autónomos con tool-calling tipado, orquestando modelos SOTA (Claude, Gemini, DeepSeek) bajo contratos formales de Spec-Driven Development (SDD) y TDD (>95% cobertura).'
      },
      {
        label: 'Servicios Core',
        text: 'Construcción y operación de microservicios de baja latencia en Go y Java (Spring Boot) desplegados sobre Kubernetes.'
      }
    ],
    stack: ['Go', 'Java (Spring Boot)', 'pgvector', 'Qdrant', 'HNSW', 'Agentic Loops', 'SDD / TDD', 'Kubernetes']
  },
  {
    period: '2023 — 2024',
    company: 'Antel',
    role: 'Software Developer',
    location: 'Montevideo, UY',
    summary:
      'Desarrollo de servicios backend y aplicaciones empresariales de alta disponibilidad para la principal empresa de telecomunicaciones de Uruguay.',
    notes: [
      {
        label: 'CI/CD & Contenedores',
        text: 'Diseño e implementación de pipelines automatizados de integración y despliegue continuo hacia clústeres Kubernetes y entornos Docker.'
      },
      {
        label: 'Búsqueda & APIs',
        text: 'Construcción de servicios RESTful en Java (Spring Boot), indexación con Apache Solr y persistencia transaccional en PostgreSQL.'
      }
    ],
    stack: ['Java', 'Spring Boot', 'React', 'Apache Solr', 'PostgreSQL', 'Docker', 'Kubernetes', 'CI/CD']
  },
  {
    period: '2022 — 2023',
    company: 'Codere',
    role: 'Implementador de Software',
    location: 'Montevideo, UY',
    summary:
      'Operación de sistemas transaccionales, optimización de bases de datos relacionales y aseguramiento de calidad en producción.',
    notes: [
      {
        label: 'Rendimiento SQL',
        text: 'Refactorización de consultas y planes de ejecución en SQL Server, reduciendo tiempos de respuesta transaccional en un 15%.'
      },
      {
        label: 'Pruebas de Carga',
        text: 'Automatización de pruebas funcionales y de estrés mediante JMeter, SoapUI y Postman sobre infraestructura Windows Server.'
      }
    ],
    stack: ['SQL Server', 'JavaScript', 'JMeter', 'SoapUI', 'Postman', 'Windows Server']
  },
  {
    period: '2021 — PRESENTE',
    company: 'Consultoría & Producto',
    role: 'Full Stack & AI Engineer (Independiente)',
    location: 'Remoto',
    summary:
      'Diseño y entrega de plataformas web a medida e integraciones de IA generativa para marcas comerciales.',
    notes: [
      {
        label: 'Renault (Cuento Kilómetros)',
        text: 'Desarrollo integral junto a Renault de una plataforma interactiva que genera audio-cuentos infantiles personalizados con IA según los pasajeros y el modelo de vehículo.'
      },
      {
        label: 'Arquitectura Web',
        text: 'Desarrollo end-to-end y despliegue de productos digitales en Next.js, React y Node.js.'
      }
    ],
    stack: ['Next.js', 'React', 'Node.js', 'AI Audio APIs', 'Vercel']
  }
];

const Experience = () => {
  return (
    <section id="experience" className="editorial-section">
      <div className="container">
        <div className="editorial-grid">
          <aside className="section-sidebar">
            <span className="section-index">§ 02 — Historial</span>
            <h2 className="section-title">Trayectoria profesional</h2>
            <p className="section-note">
              Registro cronológico de roles en ingeniería de plataforma, banca/telecomunicaciones y consultoría.
            </p>
          </aside>

          <div className="exp-ledger">
            {EXPERIENCES.map((exp, idx) => (
              <article key={idx} className="exp-entry">
                <div className="exp-entry-meta">
                  <span className="exp-period">{exp.period}</span>
                  <span className="exp-location">{exp.location}</span>
                </div>

                <div className="exp-entry-main">
                  <header className="exp-entry-header">
                    <h3 className="exp-company">{exp.company}</h3>
                    <span className="exp-role">{exp.role}</span>
                  </header>

                  <p className="exp-summary">{exp.summary}</p>

                  <ul className="exp-notes-list">
                    {exp.notes.map((n, i) => (
                      <li key={i} className="exp-note-item">
                        <span className="note-tag">{n.label}:</span> {n.text}
                      </li>
                    ))}
                  </ul>

                  <div className="exp-stack-row">
                    {exp.stack.map((tech, i) => (
                      <span key={i} className="exp-tech-code">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
