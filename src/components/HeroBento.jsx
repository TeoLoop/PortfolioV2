import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  Flame, 
  Cpu, 
  Database, 
  Zap, 
  ShieldCheck, 
  Github, 
  Linkedin, 
  Mail, 
  Download, 
  Gamepad2, 
  Bot, 
  Terminal, 
  Layers, 
  ArrowRight,
  Activity,
  Play
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { playClickSound, playSuccessSound, playPowerupSound, playAgentSound } from '../utils/sound';
import FotoPerfil from '../assets/FP.jpg';
import '../styles/HeroBento.css';

const VECTOR_PRESETS = [
  { name: 'Búsqueda Semántica MELI', dim: '1536-D', similarity: '0.984', latency: '18ms', desc: 'pgvector + Qdrant cluster' },
  { name: 'Loop Agéntico Autónomo', dim: 'Claude 3.5 / Gemini', similarity: '0.991', latency: '24ms', desc: 'Tool calling & self-healing' },
  { name: 'Microservicio Go / Java', dim: 'REST & Events', similarity: '0.976', latency: '6ms', desc: 'Alta concurrencia en K8s' },
  { name: 'Pipeline SDD + TDD', dim: 'Spec & Contracts', similarity: '0.998', latency: '12ms', desc: '98%+ Test coverage & evals' }
];

export const HeroBento = () => {
  const { openArcade, openCopilot, triggerConfetti } = useTheme();
  
  // Modo Vende Humo Switch State
  const [vendeHumoMode, setVendeHumoMode] = useState(false);
  const [activeVectorIdx, setActiveVectorIdx] = useState(0);
  const [agentStep, setAgentStep] = useState(3);
  const [isRunningAgent, setIsRunningAgent] = useState(false);

  const toggleVendeHumo = () => {
    const next = !vendeHumoMode;
    setVendeHumoMode(next);
    if (next) {
      playPowerupSound();
      triggerConfetti({
        particleCount: 100,
        spread: 90,
        origin: { y: 0.5 },
        colors: ['#ff4500', '#ff8c00', '#ffd700', '#10b981', '#06b6d4']
      });
    } else {
      playClickSound();
    }
  };

  const runAgentSimulation = () => {
    if (isRunningAgent) return;
    setIsRunningAgent(true);
    setAgentStep(0);
    playClickSound();

    setTimeout(() => { playAgentSound(); setAgentStep(1); }, 400);
    setTimeout(() => { playAgentSound(); setAgentStep(2); }, 900);
    setTimeout(() => {
      playSuccessSound();
      setAgentStep(3);
      setIsRunningAgent(false);
    }, 1400);
  };

  const scrollTo = (id) => {
    playClickSound();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="hero-bento-section">
      <div className="container">
        {/* Top Header Banner */}
        <div className="hero-top-announcement">
          <div className="announcement-pill">
            <span className="live-radar-dot"></span>
            <span className="pill-primary">MERCADO LIBRE AI CORE</span>
            <span className="pill-divider">·</span>
            <span className="pill-secondary">2 EQUIPOS · EMBEDDINGS & LOOPS AGÉNTICOS</span>
          </div>

          <div className="vende-humo-toggle-wrap">
            <button 
              className={`vende-humo-btn ${vendeHumoMode ? 'active-humo' : ''}`}
              onClick={toggleVendeHumo}
              title="Activar / Desactivar Modo Vende Humo Silicon Valley"
            >
              <Flame size={16} className={vendeHumoMode ? 'flame-anim' : ''} />
              <span>{vendeHumoMode ? '🔥 MODO VENDE HUMO: 1000% ACTIVADO' : '💨 ACTIVAR MODO VENDE HUMO'}</span>
            </button>
          </div>
        </div>

        {/* Hero Title & Identity */}
        <div className="hero-bento-heading">
          <h1 className="hero-super-title">
            MATEO LÓPEZ
          </h1>
          <h2 className="hero-super-subtitle">
            <span className="text-gradient">SOFTWARE ENGINEER @ MERCADO LIBRE</span>
            <span className="subtitle-divider">·</span>
            <span className="subtitle-light">AI EMBEDDINGS & AGENTIC ARCHITECTURES</span>
          </h2>
          <p className="hero-punchy-bio">
            Construyo la infraestructura de Inteligencia Artificial que escala a millones de usuarios en América Latina. 
            Especializado en <strong>espacios vectoriales densos</strong>, <strong>bases de datos vectoriales (pgvector, Qdrant)</strong>, 
            <strong>loops agénticos autónomos</strong>, metodologías <strong>SDD (Spec-Driven) & TDD</strong>, y microservicios de ultra-baja latencia en <strong>Go y Java Spring Boot</strong>.
          </p>
        </div>

        {/* MAIN BENTO GRID */}
        <div className="bento-grid">
          {/* BENTO CARD 1: Profile & Editorial Card with NEW PHOTO */}
          <div id="about" className="bento-card card-profile">
            <div className="profile-img-container">
              <img src={FotoPerfil} alt="Mateo López" className="profile-img-new" />
              <div className="profile-img-overlay"></div>
              <div className="profile-status-pill">
                <span className="status-indicator"></span>
                <span>En producción en Mercado Libre</span>
              </div>
            </div>

            <div className="profile-info-block">
              <h3 className="profile-name">Mateo López</h3>
              <p className="profile-role">Software Engineer · AI & Systems</p>
              <p className="profile-location">📍 Montevideo, Uruguay · Escala Regional</p>

              <div className="profile-badges-cluster">
                <span className="badge-chip">🤖 AI Embeddings (1536-D)</span>
                <span className="badge-chip">⚡ Loops Agénticos</span>
                <span className="badge-chip">🛡️ SDD & TDD</span>
                <span className="badge-chip">🚀 Go & Spring Boot</span>
              </div>

              {/* Action buttons */}
              <div className="profile-actions-row">
                <a href="/MateoLopezCV.pdf" download className="btn-bento-action btn-cv">
                  <Download size={15} />
                  <span>Descargar CV</span>
                </a>
                <a href="https://www.linkedin.com/in/lopezmateo/" target="_blank" rel="noopener noreferrer" className="btn-bento-icon" aria-label="LinkedIn">
                  <Linkedin size={18} />
                </a>
                <a href="https://github.com/TeoLoop" target="_blank" rel="noopener noreferrer" className="btn-bento-icon" aria-label="GitHub">
                  <Github size={18} />
                </a>
                <a href="mailto:matelopez2830@gmail.com" className="btn-bento-icon" aria-label="Email">
                  <Mail size={18} />
                </a>
              </div>
            </div>
          </div>

          {/* BENTO CARD 2: "MODO VENDE HUMO" TELEMETRY & STATS */}
          <div className={`bento-card card-metrics ${vendeHumoMode ? 'card-humo-active' : ''}`}>
            <div className="card-header-line">
              <div className="card-title-group">
                {vendeHumoMode ? <Flame size={18} className="text-orange" /> : <Activity size={18} className="text-accent" />}
                <h4 className="card-title">
                  {vendeHumoMode ? '🔥 Telemetría: Modo Vende Humo Galáctico' : '⚡ Telemetría de Ingeniería Real'}
                </h4>
              </div>
              <span className="card-tag">
                {vendeHumoMode ? 'HYPE OVERLOAD' : 'PROD VERIFIED'}
              </span>
            </div>

            <div className="metrics-bento-grid">
              <div className="metric-box">
                <span className="metric-num">
                  {vendeHumoMode ? '100% PURO' : '3+ Años'}
                </span>
                <span className="metric-lbl">
                  {vendeHumoMode ? 'Humo de Silicon Valley' : 'Experiencia en Producción'}
                </span>
              </div>

              <div className="metric-box">
                <span className="metric-num">
                  {vendeHumoMode ? '2 / 2' : '2 Equipos'}
                </span>
                <span className="metric-lbl">
                  {vendeHumoMode ? 'Equipos Conquistados en MELI' : 'Search AI & Agent Platform'}
                </span>
              </div>

              <div className="metric-box">
                <span className="metric-num">
                  {vendeHumoMode ? '65,536-D' : '1536-D'}
                </span>
                <span className="metric-lbl">
                  {vendeHumoMode ? 'Hiper-Espacio Cuántico' : 'Espacios Vectoriales Densos'}
                </span>
              </div>

              <div className="metric-box">
                <span className="metric-num">
                  {vendeHumoMode ? '0.0001ms' : '<30ms'}
                </span>
                <span className="metric-lbl">
                  {vendeHumoMode ? 'Latencia Pre-Cognitiva' : 'p99 Retrieval Semántico'}
                </span>
              </div>

              <div className="metric-box">
                <span className="metric-num">
                  {vendeHumoMode ? 'INFINITA' : '98.4%'}
                </span>
                <span className="metric-lbl">
                  {vendeHumoMode ? 'Resistencia a Caídas' : 'Cobertura TDD & SDD'}
                </span>
              </div>

              <div className="metric-box">
                <span className="metric-num">
                  {vendeHumoMode ? 'OVER 9000' : 'SOTA'}
                </span>
                <span className="metric-lbl">
                  {vendeHumoMode ? 'Poder de Cómputo' : 'Claude 3.5 / Gemini / GPT-4o'}
                </span>
              </div>
            </div>

            <div className="metrics-footer-note">
              {vendeHumoMode ? (
                <span className="text-orange">⚠️ CUIDADO: Este nivel de humo contiene 0% alucinaciones y 100% arquitectura distribuida real.</span>
              ) : (
                <span>Arquitecturas desplegadas sobre Kubernetes, bases de datos vectoriales y microservicios de alto rendimiento.</span>
              )}
            </div>
          </div>

          {/* BENTO CARD 3: Interactive Vector Space & Similarity Engine */}
          <div className="bento-card card-vector-lab">
            <div className="card-header-line">
              <div className="card-title-group">
                <Database size={18} className="text-accent" />
                <h4 className="card-title">Vector Space & Latent Retrieval Lab</h4>
              </div>
              <span className="card-tag">INTERACTIVO</span>
            </div>

            <p className="vector-lab-desc">
              Selecciona un vector de consulta para proyectar su embeddings en el espacio latente y calcular la similitud coseno en tiempo real:
            </p>

            <div className="vector-chips-row">
              {VECTOR_PRESETS.map((v, idx) => (
                <button
                  key={idx}
                  className={`vector-chip-btn ${activeVectorIdx === idx ? 'active' : ''}`}
                  onClick={() => { playClickSound(); setActiveVectorIdx(idx); }}
                >
                  <span>{v.name}</span>
                </button>
              ))}
            </div>

            {/* Visual Vector Computation Board */}
            <div className="vector-display-board">
              <div className="vector-data-column">
                <div className="v-label">VECTOR EMBEDDING</div>
                <div className="v-value"><code>[+0.412, -0.891, +0.334, +0.941, -0.128, ...]</code></div>
                <div className="v-sub">Dimensión: {VECTOR_PRESETS[activeVectorIdx].dim}</div>
              </div>

              <div className="vector-data-column highlight-column">
                <div className="v-label">COSINE SIMILARITY</div>
                <div className="v-similarity-score">{VECTOR_PRESETS[activeVectorIdx].similarity}</div>
                <div className="v-sub text-accent">Top 1 Nearest Neighbor</div>
              </div>

              <div className="vector-data-column">
                <div className="v-label">QUERY LATENCY</div>
                <div className="v-value font-mono">{VECTOR_PRESETS[activeVectorIdx].latency}</div>
                <div className="v-sub">{VECTOR_PRESETS[activeVectorIdx].desc}</div>
              </div>
            </div>
          </div>

          {/* BENTO CARD 4: Live Agentic Loop Simulator */}
          <div className="bento-card card-agentic-loop">
            <div className="card-header-line">
              <div className="card-title-group">
                <Zap size={18} className="text-accent" />
                <h4 className="card-title">Agentic Loop: Autonomía con SDD & TDD</h4>
              </div>
              <button 
                className="btn-trigger-agent"
                onClick={runAgentSimulation}
                disabled={isRunningAgent}
              >
                <Play size={13} />
                <span>{isRunningAgent ? 'Ejecutando...' : 'Disparar Loop'}</span>
              </button>
            </div>

            <div className="agentic-flow-steps">
              <div className={`agentic-step ${agentStep >= 0 ? 'step-on' : ''}`}>
                <div className="step-circle">1</div>
                <div className="step-text">
                  <strong>Planificación & SDD</strong>
                  <span>Contrato formal de specs</span>
                </div>
              </div>

              <div className="agentic-step-connector"></div>

              <div className={`agentic-step ${agentStep >= 1 ? 'step-on' : ''}`}>
                <div className="step-circle">2</div>
                <div className="step-text">
                  <strong>Tool Calling Vector DB</strong>
                  <span>pgvector / Qdrant retrieval</span>
                </div>
              </div>

              <div className="agentic-step-connector"></div>

              <div className={`agentic-step ${agentStep >= 2 ? 'step-on' : ''}`}>
                <div className="step-circle">3</div>
                <div className="step-text">
                  <strong>TDD Self-Reflection</strong>
                  <span>Unit tests & evals 100% OK</span>
                </div>
              </div>

              <div className="agentic-step-connector"></div>

              <div className={`agentic-step ${agentStep >= 3 ? 'step-on' : ''}`}>
                <div className="step-circle">4</div>
                <div className="step-text">
                  <strong>Respuesta Final</strong>
                  <span>Sub-30ms Microservicio</span>
                </div>
              </div>
            </div>
          </div>

          {/* BENTO CARD 5: Quick Interactive Launchers (Arcade & Copilot) */}
          <div className="bento-card card-launchers">
            <div className="launchers-content">
              <div className="launcher-item" onClick={() => openArcade()}>
                <div className="launcher-icon-box arcade-box">
                  <Gamepad2 size={24} />
                </div>
                <div>
                  <h4 className="launcher-title">Arcade Retro: Neural Runner 2099</h4>
                  <p className="launcher-desc">Esquiva alucinaciones y recolecta embeddings vectoriales en un canvas arcade interactivo.</p>
                </div>
                <button className="launcher-arrow-btn">Jugar 🎮</button>
              </div>

              <div className="launcher-item" onClick={() => openCopilot()}>
                <div className="launcher-icon-box copilot-box">
                  <Bot size={24} />
                </div>
                <div>
                  <h4 className="launcher-title">Mateo AI Copilot</h4>
                  <p className="launcher-desc">Chatea con el asistente entrenado en la arquitectura de IA y proyectos de Mateo.</p>
                </div>
                <button className="launcher-arrow-btn">Preguntar ✨</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroBento;
