import React, { useState } from 'react';
import { 
  Database, 
  Network, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  Cpu, 
  ShieldCheck, 
  Layers, 
  Server,
  Zap
} from 'lucide-react';
import '../styles/MeliInteractiveStory.css';

const SEARCH_DEMOS = [
  {
    query: "Notebook ultraliviana para programar con buena autonomía",
    vectorPreview: "[0.784, -0.412, 0.902, -0.115, 0.638, ...]",
    similarity: "98.4%",
    latency: "19ms",
    resultItem: "MacBook Air M3 16GB / 512GB SSD",
    insight: "El modelo comprende 'autonomía' y 'programar' en el espacio vectorial y mapea directamente al equipo óptimo sin necesidad de coincidencia exacta de palabras."
  },
  {
    query: "Cámara mirrorless compacta para video 4K 60fps",
    vectorPreview: "[0.312, 0.884, -0.521, 0.741, -0.098, ...]",
    similarity: "97.6%",
    latency: "23ms",
    resultItem: "Sony Alpha 6700 + Lente 18-50mm f/2.8",
    insight: "Búsqueda vectorial en Qdrant con índices HNSW: filtro de categorías y similitud semántica calculada en milisegundos."
  },
  {
    query: "Zapatillas urbanas resistentes al agua para caminar",
    vectorPreview: "[0.615, -0.221, 0.448, 0.912, -0.340, ...]",
    similarity: "96.8%",
    latency: "16ms",
    resultItem: "Salomon XT-6 Gore-Tex Waterproof",
    insight: "Resolución de sinonimia y atributos implícitos (Gore-Tex = resistente al agua) sin reglas manuales frágiles."
  }
];

export const MeliInteractiveStory = () => {
  const [activeTab, setActiveTab] = useState('search'); // 'search' | 'agents'
  const [selectedDemoIdx, setSelectedDemoIdx] = useState(0);

  const currentDemo = SEARCH_DEMOS[selectedDemoIdx];

  return (
    <section id="meli-story" className="meli-story-section">
      <div className="container">
        {/* Section Header */}
        <div className="meli-story-header">
          <span className="section-tag">Mercado Libre · Experiencia Central</span>
          <h2 className="section-headline">2 Equipos Estratégicos. Escala Masiva.</h2>
          <p className="section-subhead">
            En Mercado Libre no hacemos prototipos de juguete. Diseñamos sistemas de inteligencia artificial y microservicios que operan bajo millones de solicitudes diarias en América Latina.
          </p>
        </div>

        {/* 2 Teams Navigation Selector */}
        <div className="teams-switcher">
          <button 
            className={`team-nav-btn ${activeTab === 'search' ? 'active' : ''}`}
            onClick={() => setActiveTab('search')}
          >
            <div className="nav-icon-wrap icon-search">
              <Database size={18} />
            </div>
            <div className="nav-text-wrap">
              <span className="team-eyebrow">Equipo 01</span>
              <span className="team-title">Búsqueda Semántica & Vectores</span>
            </div>
          </button>

          <button 
            className={`team-nav-btn ${activeTab === 'agents' ? 'active' : ''}`}
            onClick={() => setActiveTab('agents')}
          >
            <div className="nav-icon-wrap icon-agent">
              <Network size={18} />
            </div>
            <div className="nav-text-wrap">
              <span className="team-eyebrow">Equipo 02</span>
              <span className="team-title">Plataforma de Agentes & SDD/TDD</span>
            </div>
          </button>
        </div>

        {/* Dynamic Interactive Card Content */}
        {activeTab === 'search' ? (
          <div className="card-bespoke story-card">
            <div className="story-split-grid">
              {/* Left narrative */}
              <div className="story-narrative-col">
                <span className="pillar-label">El Desafío & La Solución</span>
                <h3 className="story-card-title">De coincidencia de palabras a comprensión del significado</h3>
                <p className="story-card-text">
                  La búsqueda tradicional por palabras clave falla ante consultas naturales, términos ambiguos o errores ortográficos. En este equipo trabajamos en la transición hacia <strong>espacios vectoriales densos</strong>.
                </p>
                <p className="story-card-text">
                  Cada producto y cada consulta se transforma en un vector matemático. Mediante clústeres de <strong>pgvector y Qdrant</strong> con indexación aproximada HNSW, calculamos la <strong>similitud coseno</strong> para recuperar los artículos más relevantes con una latencia imperceptible (p99 inferior a 30ms) sobre microservicios en <strong>Go</strong> y <strong>Java Spring Boot</strong>.
                </p>

                <div className="story-specs-list">
                  <div className="spec-item">
                    <Zap size={16} className="text-accent" />
                    <div>
                      <strong>Latencia p99 &lt; 30ms</strong>
                      <span>Optimizada para picos masivos de tráfico regional</span>
                    </div>
                  </div>
                  <div className="spec-item">
                    <Database size={16} className="text-accent" />
                    <div>
                      <strong>Bases de Datos Vectoriales</strong>
                      <span>pgvector, Qdrant y búsqueda híbrida (BM25 + Dense)</span>
                    </div>
                  </div>
                  <div className="spec-item">
                    <Server size={16} className="text-accent" />
                    <div>
                      <strong>Microservicios en Go & Java</strong>
                      <span>Despliegues en clústeres Kubernetes con resiliencia total</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right interactive visualizer */}
              <div className="story-interactive-col">
                <div className="interactive-box-header">
                  <Sparkles size={15} className="text-accent" />
                  <span>Simulador de Recuperación Semántica</span>
                </div>

                <p className="interactive-hint">
                  Selecciona una consulta real para inspeccionar cómo el pipeline vectorial mapea la intención:
                </p>

                <div className="query-pills-cluster">
                  {SEARCH_DEMOS.map((demo, idx) => (
                    <button
                      key={idx}
                      className={`query-chip ${selectedDemoIdx === idx ? 'active' : ''}`}
                      onClick={() => setSelectedDemoIdx(idx)}
                    >
                      "{demo.query.substring(0, 36)}..."
                    </button>
                  ))}
                </div>

                <div className="vector-results-card">
                  <div className="metric-row">
                    <div>
                      <span className="m-label">VECTOR EMBEDDING</span>
                      <code className="m-val">{currentDemo.vectorPreview}</code>
                    </div>
                    <div className="m-badge">
                      <span className="m-label">LATENCIA</span>
                      <span className="m-val text-accent">{currentDemo.latency}</span>
                    </div>
                  </div>

                  <div className="result-match-box">
                    <div className="match-top">
                      <CheckCircle2 size={16} className="text-accent" />
                      <span className="match-title">Top 1 Nearest Neighbor</span>
                      <span className="match-score">Score: <strong>{currentDemo.similarity}</strong></span>
                    </div>
                    <div className="match-product-name">{currentDemo.resultItem}</div>
                    <p className="match-insight">{currentDemo.insight}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="card-bespoke story-card">
            <div className="story-split-grid">
              {/* Left narrative */}
              <div className="story-narrative-col">
                <span className="pillar-label">Autonomía con Control Riguroso</span>
                <h3 className="story-card-title">Loops Agénticos Gobernados por SDD & TDD</h3>
                <p className="story-card-text">
                  Un modelo de lenguaje aislado alucina o no puede operar sobre bases de datos de producción. En este equipo diseñamos <strong>loops agénticos autónomos</strong> donde los modelos razonan, seleccionan herramientas (Tool Calling) y ejecutan flujos de negocio complejos con auto-corrección.
                </p>
                <p className="story-card-text">
                  Para garantizar que un agente nunca rompa producción, aplicamos dos principios fundamentales:
                </p>

                <div className="story-specs-list">
                  <div className="spec-item">
                    <ShieldCheck size={16} className="text-accent" />
                    <div>
                      <strong>Spec-Driven Development (SDD)</strong>
                      <span>Los contratos de entrada, salida e invariantes de seguridad se especifican formalmente antes de escribir una línea de código.</span>
                    </div>
                  </div>
                  <div className="spec-item">
                    <CheckCircle2 size={16} className="text-accent" />
                    <div>
                      <strong>Test-Driven Development (TDD &gt;95%)</strong>
                      <span>Baterías de tests unitarios, de integración y evaluaciones automáticas continuas (evals) que validan el comportamiento determinista del agente.</span>
                    </div>
                  </div>
                  <div className="spec-item">
                    <Cpu size={16} className="text-accent" />
                    <div>
                      <strong>Orquestación SOTA Continua</strong>
                      <span>Integración constante con los modelos de vanguardia de la industria (Claude, Gemini, DeepSeek, GPT) según costo, latencia y precisión.</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right agent flow visualization */}
              <div className="story-interactive-col">
                <div className="interactive-box-header">
                  <Network size={15} className="text-accent" />
                  <span>Pipeline de Ejecución Agéntica</span>
                </div>

                <div className="agentic-pipeline-flow">
                  <div className="agent-step-node">
                    <div className="node-num">01</div>
                    <div className="node-info">
                      <h4>Análisis de Intención & SDD</h4>
                      <p>Valida la solicitud contra el contrato formal de especificación.</p>
                    </div>
                  </div>

                  <div className="agent-step-arrow">↓</div>

                  <div className="agent-step-node">
                    <div className="node-num">02</div>
                    <div className="node-info">
                      <h4>Tool Calling Determinista</h4>
                      <p>Invoca microservicios internos y bases de datos con parámetros tipados.</p>
                    </div>
                  </div>

                  <div className="agent-step-arrow">↓</div>

                  <div className="agent-step-node">
                    <div className="node-num">03</div>
                    <div className="node-info">
                      <h4>Evaluación & TDD Assertion</h4>
                      <p>El loop valida la respuesta contra las aserciones de calidad antes del retorno.</p>
                    </div>
                  </div>

                  <div className="agent-step-arrow">↓</div>

                  <div className="agent-step-node node-success">
                    <div className="node-num">04</div>
                    <div className="node-info">
                      <h4>Respuesta Segura en Producción</h4>
                      <p>Microservicio en Go / Java retorna el resultado garantizado al usuario final.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default MeliInteractiveStory;
