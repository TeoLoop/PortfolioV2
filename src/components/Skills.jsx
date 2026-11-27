import React from 'react';
import { Sparkles, ShieldCheck, Server, Cloud, Check } from 'lucide-react';
import '../styles/Skills.css';

const SKILL_PILLARS = [
  {
    title: 'IA Generativa & Espacios Vectoriales',
    icon: Sparkles,
    desc: 'Diseño e indexación de espacios vectoriales de alta dimensionalidad para búsqueda semántica masiva y RAG.',
    items: [
      'Embeddings Vectoriales & Espacios Densos',
      'pgvector & Qdrant Cluster',
      'Similitud Coseno & HNSW',
      'RAG Avanzado & Búsqueda Híbrida',
      'Modelos SOTA (Claude, Gemini, DeepSeek)'
    ]
  },
  {
    title: 'Loops Agénticos, SDD & TDD',
    icon: ShieldCheck,
    desc: 'Ingeniería rigurosa basada en especificaciones formales, pruebas exhaustivas y flujos autónomos.',
    items: [
      'Loops Agénticos Autónomos',
      'Tool Calling Estructurado',
      'Spec-Driven Development (SDD)',
      'Test-Driven Development (TDD >95%)',
      'Evaluaciones Automatizadas de LLMs'
    ]
  },
  {
    title: 'Backend & Sistemas Distribuidos',
    icon: Server,
    desc: 'Microservicios de alta concurrencia y resiliencia ante picos masivos de tráfico en América Latina.',
    items: [
      'Java & Spring Boot',
      'Go (Golang)',
      'Arquitecturas Orientadas a Eventos',
      'PostgreSQL, Solr & MySQL',
      'APIs RESTful de Alto Rendimiento'
    ]
  },
  {
    title: 'Cloud, DevOps & Observabilidad',
    icon: Cloud,
    desc: 'Despliegues automatizados y trazabilidad en tiempo real sobre clústeres de contenedores.',
    items: [
      'Kubernetes & Docker',
      'Pipelines CI/CD Automatizados',
      'Prometheus & Grafana (Latencia p99)',
      'Elasticsearch & Kibana',
      'Control de Versiones con Git'
    ]
  }
];

const Skills = () => {
  return (
    <section id="skills" className="apple-skills-section">
      <div className="container">
        <div className="section-header-block">
          <span className="section-tag">Capacidades Técnicas</span>
          <h2 className="section-headline">Habilidades & Metodologías</h2>
          <p className="section-subhead">
            Enfoque holístico de ingeniería que combina los últimos avances en modelos de inteligencia artificial con la solidez de arquitecturas backend de misión crítica.
          </p>
        </div>

        <div className="skills-pillar-grid">
          {SKILL_PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div key={idx} className="apple-card skill-pillar-card">
                <div className="pillar-header-wrap">
                  <div className="pillar-icon-box">
                    <Icon size={20} />
                  </div>
                  <h3 className="pillar-card-title">{pillar.title}</h3>
                </div>

                <p className="pillar-card-desc">{pillar.desc}</p>

                <ul className="pillar-checklist">
                  {pillar.items.map((item, i) => (
                    <li key={i} className="checklist-row">
                      <Check size={15} className="check-icon" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
