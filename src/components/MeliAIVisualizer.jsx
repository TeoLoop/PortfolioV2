import React, { useState } from 'react';
import { 
  Sparkles, 
  Cpu, 
  Database, 
  Network, 
  CheckCircle2, 
  ArrowRight, 
  Zap, 
  Activity, 
  ShieldCheck, 
  Layers, 
  Terminal,
  RefreshCw
} from 'lucide-react';
import { playClickSound, playAgentSound, playSuccessSound } from '../utils/sound';
import '../styles/MeliAIVisualizer.css';

const PRESET_QUERIES = [
  {
    query: "Notebook ultraliviana para desarrollo con IA y 32GB RAM",
    embedding: [0.892, 0.412, -0.635, 0.941, -0.128, 0.774],
    topMatch: "MacBook Pro M3 Max 36GB - Mercado Envíos Full",
    cosineSim: 0.984,
    latency: "19ms",
    team: "Search & Semantic Discovery"
  },
  {
    query: "Cámara mirrorless 4K 60fps sensor full frame con lente",
    embedding: [0.342, 0.915, 0.128, -0.541, 0.823, 0.612],
    topMatch: "Sony Alpha A7 IV + Lente 28-70mm f/3.5-5.6",
    cosineSim: 0.968,
    latency: "24ms",
    team: "Search & Semantic Discovery"
  },
  {
    query: "Agente autónomo: resolver reclamo post-venta con SDD y TDD",
    embedding: [0.771, -0.320, 0.884, 0.512, -0.219, 0.953],
    topMatch: "Autonomous Support Orchestrator (99.8% Test Pass)",
    cosineSim: 0.992,
    latency: "32ms",
    team: "Agentic Engineering Platform"
  }
];

const MeliAIVisualizer = () => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [activeStage, setActiveStage] = useState(3);
  const [isSimulating, setIsSimulating] = useState(false);
  const [activeMeliTeam, setActiveMeliTeam] = useState('both'); // 'team1', 'team2', 'both'

  const currentPreset = PRESET_QUERIES[selectedIdx];

  const handleSimulate = (idx) => {
    playClickSound();
    setSelectedIdx(idx);
    setIsSimulating(true);
    setActiveStage(0);

    setTimeout(() => {
      playAgentSound();
      setActiveStage(1);
    }, 400);

    setTimeout(() => {
      playAgentSound();
      setActiveStage(2);
    }, 900);

    setTimeout(() => {
      playSuccessSound();
      setActiveStage(3);
      setIsSimulating(false);
    }, 1500);
  };

  return (
    <div className="meli-ai-showcase">
      {/* Header Badge */}
      <div className="meli-showcase-header">
        <div className="meli-live-pill">
          <span className="meli-pulsing-dot"></span>
          <span>SISTEMA EN PRODUCCIÓN · ESCALA LATAM</span>
        </div>
        <div className="meli-metrics-bar">
          <span className="metric-tag"><Zap size={14} /> p99: &lt;30ms</span>
          <span className="metric-tag"><Database size={14} /> Vector Dim: 1536</span>
          <span className="metric-tag"><ShieldCheck size={14} /> TDD Coverage: 98.4%</span>
        </div>
      </div>

      {/* 2 Teams Switcher */}
      <div className="meli-teams-grid">
        <div 
          className={`meli-team-card ${activeMeliTeam === 'team1' || activeMeliTeam === 'both' ? 'active' : ''}`}
          onClick={() => { playClickSound(); setActiveMeliTeam(activeMeliTeam === 'team1' ? 'both' : 'team1'); }}
        >
          <div className="team-header">
            <div className="team-icon-wrap team-1-icon">
              <Database size={20} />
            </div>
            <div>
              <span className="team-sub">Equipo 1 · Mercado Libre</span>
              <h4 className="team-title">Core AI Search & Vector Embeddings</h4>
            </div>
          </div>
          <p className="team-desc">
            Evolución del motor de búsqueda de Mercado Libre de matching léxico a <strong>espacios vectoriales densos de alta dimensionalidad</strong>. 
            Indexación y retrieval semántico ultra-rápido en <strong>pgvector & Qdrant</strong>, orquestando microservicios de baja latencia en Java Spring Boot y Go para millones de productos.
          </p>
          <div className="team-tags">
            <span>Vector Embeddings</span>
            <span>pgvector / Qdrant</span>
            <span>RAG Pipelines</span>
            <span>Cosine Similarity</span>
            <span>Go & Spring Boot</span>
          </div>
        </div>

        <div 
          className={`meli-team-card ${activeMeliTeam === 'team2' || activeMeliTeam === 'both' ? 'active' : ''}`}
          onClick={() => { playClickSound(); setActiveMeliTeam(activeMeliTeam === 'team2' ? 'both' : 'team2'); }}
        >
          <div className="team-header">
            <div className="team-icon-wrap team-2-icon">
              <Network size={20} />
            </div>
            <div>
              <span className="team-sub">Equipo 2 · Mercado Libre</span>
              <h4 className="team-title">Agentic Loops, SDD & SOTA LLMs</h4>
            </div>
          </div>
          <p className="team-desc">
            Diseño e implementación de <strong>loops agénticos autónomos</strong> con llamadas a herramientas (Tool Calling) y auto-reflexión.
            Ingeniería de vanguardia basada en <strong>Spec-Driven Development (SDD)</strong> y <strong>Test-Driven Development (TDD)</strong>, 
            orquestando los últimos modelos del mundo (Claude 3.5, Gemini 1.5/2.0, GPT-4o, DeepSeek).
          </p>
          <div className="team-tags">
            <span>Agentic Loops</span>
            <span>SDD (Spec-Driven)</span>
            <span>TDD & Automated Evals</span>
            <span>SOTA LLM Orchestration</span>
            <span>Tool Calling & Self-Healing</span>
          </div>
        </div>
      </div>

      {/* Interactive Simulator */}
      <div className="interactive-simulator-box">
        <div className="simulator-title-bar">
          <div className="title-left">
            <Terminal size={18} className="text-accent" />
            <span className="sim-title">Simulador Interactivo: Pipeline de IA & Vector Space</span>
          </div>
          <span className="sim-badge">LIVE DEMO INTERACTIVA</span>
        </div>

        <p className="sim-intro">
          Haz clic en una consulta para ver en tiempo real cómo el pipeline procesa embeddings, busca en la base de datos vectorial y ejecuta el loop agéntico:
        </p>

        {/* Query Pills */}
        <div className="query-selectors">
          {PRESET_QUERIES.map((item, idx) => (
            <button
              key={idx}
              className={`query-pill-btn ${selectedIdx === idx ? 'active' : ''}`}
              onClick={() => handleSimulate(idx)}
            >
              <Sparkles size={14} />
              <span>"{item.query.substring(0, 42)}..."</span>
            </button>
          ))}
        </div>

        {/* Step-by-Step Pipeline Visualizer */}
        <div className="pipeline-flow">
          {/* Step 1 */}
          <div className={`pipeline-step ${activeStage >= 1 ? 'step-completed' : ''} ${activeStage === 0 ? 'step-active' : ''}`}>
            <div className="step-num">01</div>
            <div className="step-content">
              <div className="step-label">Dense Vector Embedding</div>
              <div className="step-detail">
                Vector 1536-D: <code>[{currentPreset.embedding.map(n => (n > 0 ? `+${n}` : n)).join(', ')}]</code>
              </div>
            </div>
          </div>

          <div className="pipeline-arrow"><ArrowRight size={18} /></div>

          {/* Step 2 */}
          <div className={`pipeline-step ${activeStage >= 2 ? 'step-completed' : ''} ${activeStage === 1 ? 'step-active' : ''}`}>
            <div className="step-num">02</div>
            <div className="step-content">
              <div className="step-label">Búsqueda Vectorial (Qdrant/pgvector)</div>
              <div className="step-detail">
                Similitud Coseno: <strong className="text-accent">{(currentPreset.cosineSim * 100).toFixed(1)}%</strong> | Latencia: <strong>{currentPreset.latency}</strong>
              </div>
            </div>
          </div>

          <div className="pipeline-arrow"><ArrowRight size={18} /></div>

          {/* Step 3 */}
          <div className={`pipeline-step ${activeStage >= 3 ? 'step-completed' : ''} ${activeStage === 2 ? 'step-active' : ''}`}>
            <div className="step-num">03</div>
            <div className="step-content">
              <div className="step-label">Loop Agéntico (SDD + TDD Verified)</div>
              <div className="step-detail">
                <span>Tool Calling ejecutado</span> · <span className="text-accent">Evals 100% OK</span>
              </div>
            </div>
          </div>
        </div>

        {/* Output Result Card */}
        <div className="sim-result-card">
          <div className="result-header">
            <CheckCircle2 size={18} className="text-accent" />
            <span className="result-title">Top 1 Semantic Match Retornado:</span>
            <span className="result-team-pill">{currentPreset.team}</span>
          </div>
          <div className="result-body">
            <div className="result-product-name">{currentPreset.topMatch}</div>
            <div className="result-stats">
              <span>Score de Relevancia: <strong>{currentPreset.cosineSim}</strong></span>
              <span>•</span>
              <span>Arquitectura: <strong>Microservicios Resilientes en Go/Java</strong></span>
              <span>•</span>
              <span>Pipeline: <strong>TDD Strict Pattern</strong></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MeliAIVisualizer;
