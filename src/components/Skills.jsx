import React from 'react';
import '../styles/Skills.css';

const TECHNICAL_INDEX = [
  {
    code: 'DOM-01',
    domain: 'Búsqueda Semántica & Espacios Vectoriales',
    notes:
      'Modelado de similitud semántica en catálogos masivos, indexación aproximada de vecinos más cercanos y recuperación híbrida con presupuestos estrictos de latencia.',
    items: [
      'Dense Vector Embeddings',
      'Qdrant & pgvector (PostgreSQL)',
      'Índices HNSW & Similitud Coseno',
      'Búsqueda Híbrida (BM25 + ANN)',
      'Pipelines RAG de baja latencia'
    ]
  },
  {
    code: 'DOM-02',
    domain: 'Runtimes Agénticos, SDD & Evaluación',
    notes:
      'Construcción de agentes con razonamiento multi-paso e invocación determinista de herramientas bajo contratos formales y suites automatizadas de regresión.',
    items: [
      'Loops Agénticos Autónomos',
      'Structured Tool Calling & JSON Schemas',
      'Spec-Driven Development (SDD)',
      'Test-Driven Development (TDD >95%)',
      'Orquestación de LLMs (Claude, Gemini, GPT, DeepSeek)'
    ]
  },
  {
    code: 'DOM-03',
    domain: 'Arquitectura Backend & Sistemas Distribuidos',
    notes:
      'Diseño de microservicios concurrentes, APIs tipadas y persistencia relacional o documental capaces de absorber picos regionales de tráfico.',
    items: [
      'Go (Golang)',
      'Java & Spring Boot / Spring Security',
      'PostgreSQL, Apache Solr, MySQL, SQL Server',
      'Arquitecturas Orientadas a Eventos & WebSockets',
      'Diseño de APIs RESTful & Contratos'
    ]
  },
  {
    code: 'DOM-04',
    domain: 'Infraestructura, Contenedores & Frontend',
    notes:
      'Automatización del ciclo de entrega, observabilidad de métricas p95/p99 en producción y desarrollo de interfaces web rápidas.',
    items: [
      'Kubernetes & Docker / Docker Compose',
      'Pipelines CI/CD & Git Workflows',
      'Observabilidad (Prometheus, Grafana, Kibana)',
      'React, Next.js & Node.js',
      'Pruebas de Carga (JMeter, Postman)'
    ]
  }
];

const Skills = () => {
  return (
    <section id="skills" className="editorial-section">
      <div className="container">
        <div className="editorial-grid">
          <aside className="section-sidebar">
            <span className="section-index">§ 04 — Oficio &amp; Stack</span>
            <h2 className="section-title">Especificación técnica</h2>
            <p className="section-note">
              Herramientas y prácticas utilizadas diariamente en entornos productivos.
            </p>
          </aside>

          <div className="spec-matrix">
            {TECHNICAL_INDEX.map((group) => (
              <div key={group.code} className="spec-row">
                <div className="spec-domain-col">
                  <span className="spec-code">{group.code}</span>
                  <h3 className="spec-domain-title">{group.domain}</h3>
                  <p className="spec-domain-notes">{group.notes}</p>
                </div>

                <ul className="spec-items-col">
                  {group.items.map((item, i) => (
                    <li key={i} className="spec-item-row">
                      <span className="spec-item-idx">0{i + 1}</span>
                      <span className="spec-item-name">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
