import React, { useState } from 'react';
import { 
  Sparkles, 
  Cpu, 
  Database, 
  Server, 
  Cloud, 
  ShieldCheck, 
  Layers, 
  Code2, 
  CheckCircle2,
  Zap
} from 'lucide-react';
import { playClickSound } from '../utils/sound';
import '../styles/InteractiveTechRadar.css';

const RADAR_PILLARS = [
  {
    id: 'ai-vector',
    title: 'IA Generativa & Vector Spaces',
    icon: Sparkles,
    tag: 'Núcleo de Producción',
    color: '#10b981',
    skills: [
      { name: 'Vector Embeddings (1536-D)', level: 'Experto', desc: 'Representaciones densas en alta dimensionalidad' },
      { name: 'Vector Databases (pgvector & Qdrant)', level: 'Experto', desc: 'Índices HNSW/IVFFlat con p99 <30ms' },
      { name: 'Cosine Similarity & Latent Search', level: 'Experto', desc: 'Retrieval semántico masivo' },
      { name: 'RAG Avanzado & Hybrid Search', level: 'Avanzado', desc: 'Fusión léxica BM25 + Vectorial' },
      { name: 'Modelos SOTA (Claude, Gemini, DeepSeek)', level: 'Avanzado', desc: 'Orquestación de última generación' }
    ]
  },
  {
    id: 'agentic-sdd-tdd',
    title: 'Loops Agénticos, SDD & TDD',
    icon: ShieldCheck,
    tag: 'Ingeniería Rigurosa',
    color: '#06b6d4',
    skills: [
      { name: 'Autonomous Agentic Loops', level: 'Experto', desc: 'Flujos multi-paso con auto-reflexión y memoria' },
      { name: 'Structured Tool Calling', level: 'Experto', desc: 'Ejecución determinista de herramientas' },
      { name: 'Spec-Driven Development (SDD)', level: 'Experto', desc: 'Formalización de contratos e invariantes' },
      { name: 'Test-Driven Development (TDD)', level: 'Experto', desc: 'Cobertura >95% y evals continuas' },
      { name: 'Self-Healing Workflows', level: 'Avanzado', desc: 'Recuperación automática de fallos' }
    ]
  },
  {
    id: 'backend-systems',
    title: 'Backend & Sistemas Distribuidos',
    icon: Server,
    tag: 'Escala & Concurrencia',
    color: '#8b5cf6',
    skills: [
      { name: 'Java & Spring Boot', level: 'Experto', desc: 'Microservicios empresariales de alta disponibilidad' },
      { name: 'Go (Golang)', level: 'Avanzado', desc: 'Servicios de baja latencia y alta concurrencia' },
      { name: 'REST APIs & Event-Driven', level: 'Experto', desc: 'Mensajería distribuida asíncrona' },
      { name: 'PostgreSQL / Solr / MySQL', level: 'Experto', desc: 'Almacenamiento transaccional y búsqueda' },
      { name: 'Microservicios Resilientes', level: 'Experto', desc: 'Circuit Breakers y resiliencia ante picos' }
    ]
  },
  {
    id: 'cloud-devops',
    title: 'Cloud, DevOps & Observabilidad',
    icon: Cloud,
    tag: 'Infraestructura',
    color: '#f59e0b',
    skills: [
      { name: 'Kubernetes & Docker', level: 'Avanzado', desc: 'Orquestación y contenedores en producción' },
      { name: 'Pipelines CI/CD', level: 'Avanzado', desc: 'Despliegues automatizados y continuos' },
      { name: 'Prometheus & Grafana', level: 'Avanzado', desc: 'Monitoreo de métricas y latencia p99' },
      { name: 'Elasticsearch & Kibana', level: 'Avanzado', desc: 'Logging distribuido y trazabilidad' },
      { name: 'Git & Trunk-Based Dev', level: 'Experto', desc: 'Control de versiones en equipos multiculturales' }
    ]
  }
];

export const InteractiveTechRadar = () => {
  const [activePillar, setActivePillar] = useState('ai-vector');

  const handleSelectPillar = (id) => {
    playClickSound();
    setActivePillar(id);
  };

  const current = RADAR_PILLARS.find(p => p.id === activePillar) || RADAR_PILLARS[0];

  return (
    <section id="skills" className="tech-radar-section">
      <div className="container">
        {/* Header */}
        <div className="radar-header">
          <div className="radar-pill">
            <Zap size={14} className="text-accent" />
            <span>RADAR DE ARQUITECTURA & COMPETENCIAS</span>
          </div>
          <h2 className="radar-title">TECH MATRIX & CAPACIDADES</h2>
          <p className="radar-subtitle">
            Un desglose detallado de las tecnologías, paradigmas y metodologías que utilizo para diseñar sistemas escalables de clase mundial.
          </p>
        </div>

        {/* 4 Pillars Navigation */}
        <div className="radar-pillars-row">
          {RADAR_PILLARS.map((p) => {
            const Icon = p.icon;
            const isActive = activePillar === p.id;
            return (
              <button
                key={p.id}
                className={`pillar-tab-btn ${isActive ? 'active' : ''}`}
                onClick={() => handleSelectPillar(p.id)}
              >
                <div className="pillar-btn-icon" style={{ color: p.color }}>
                  <Icon size={20} />
                </div>
                <div className="pillar-btn-text">
                  <span className="pillar-btn-title">{p.title}</span>
                  <span className="pillar-btn-tag">{p.tag}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Pillar Matrix Display */}
        <div className="pillar-display-card">
          <div className="pillar-display-top">
            <div className="pillar-title-wrap">
              <span className="pillar-glow-dot" style={{ background: current.color }}></span>
              <h3 className="pillar-title-active">{current.title}</h3>
            </div>
            <span className="pillar-badge-active">{current.tag}</span>
          </div>

          <div className="skills-matrix-grid">
            {current.skills.map((s, idx) => (
              <div key={idx} className="matrix-skill-item">
                <div className="matrix-item-top">
                  <CheckCircle2 size={16} className="text-accent" />
                  <span className="skill-name-bold">{s.name}</span>
                  <span className="skill-level-pill">{s.level}</span>
                </div>
                <p className="skill-item-desc">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default InteractiveTechRadar;
