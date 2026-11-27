import React, { useState } from 'react';
import '../styles/MeliInteractiveStory.css';

const SEARCH_TRACES = [
  {
    id: 'trace-01',
    query: 'notebook liviana para programar con buena batería',
    tokens: ['notebook', 'liviana', 'programar', 'batería'],
    vector: '[0.0418, -0.0892, 0.1143, -0.0271, 0.0764, ... 1536d]',
    indexParams: 'HNSW (ef_search=64, M=16) · cosine',
    latencyBreakdown: 'embed: 6.2ms | ann_search: 9.4ms | rerank: 3.4ms (total: 19.0ms)',
    topMatch: 'MacBook Air M3 16GB RAM / 512GB SSD',
    cosineScore: '0.942',
    lexicalMatch: '0.310 (falla por ausencia de palabra "batería" en ficha)',
    note: 'La ficha técnica original habla de "18 horas de autonomía" y "chip M3". El vector denso captura la equivalencia semántica sin depender de reglas de sinónimos manuales.'
  },
  {
    id: 'trace-02',
    query: 'zapatillas impermeables para trekking o lluvia',
    tokens: ['zapatillas', 'impermeables', 'trekking', 'lluvia'],
    vector: '[-0.0612, 0.0341, 0.0987, 0.0529, -0.0411, ... 1536d]',
    indexParams: 'HNSW (ef_search=64, M=16) · hybrid (BM25 + Dense)',
    latencyBreakdown: 'embed: 5.8ms | ann_search: 7.1ms | rerank: 3.1ms (total: 16.0ms)',
    topMatch: 'Salomon XT-6 Gore-Tex Trail Running',
    cosineScore: '0.928',
    lexicalMatch: '0.405 (la ficha especifica membrana "Gore-Tex", no "lluvia")',
    note: 'En el espacio vectorial, el atributo implícito "Gore-Tex" queda vecino a consultas sobre impermeabilidad y lluvia en senderismo.'
  },
  {
    id: 'trace-03',
    query: 'cámara compacta para grabar video 4k sin que pese',
    tokens: ['cámara', 'compacta', 'video', '4k', 'peso'],
    vector: '[0.0195, 0.0772, -0.0641, 0.0812, -0.0129, ... 1536d]',
    indexParams: 'Qdrant Cluster · shard_key=category_electronics',
    latencyBreakdown: 'embed: 6.5ms | ann_search: 12.1ms | rerank: 4.4ms (total: 23.0ms)',
    topMatch: 'Sony Alpha a6700 Mirrorless APS-C (493g)',
    cosineScore: '0.919',
    lexicalMatch: '0.512 (coincide "4K", ignora restricción de peso)',
    note: 'El filtrado pre-ANN por metadatos estructurados combinado con similitud coseno prioriza cuerpos APS-C livianos frente a cámaras de cine pesadas.'
  }
];

export const MeliInteractiveStory = () => {
  const [selectedTraceIdx, setSelectedTraceIdx] = useState(0);
  const trace = SEARCH_TRACES[selectedTraceIdx];

  return (
    <section id="meli-story" className="editorial-section">
      <div className="container">
        <div className="editorial-grid">
          {/* Left Sticky Sidebar */}
          <aside className="section-sidebar">
            <span className="section-index">§ 01 — Caso de Estudio</span>
            <h2 className="section-title">Notas de ingeniería en Mercado Libre</h2>
            <p className="section-note">
              Dos equipos de plataforma core: recuperación vectorial sub-30ms y ejecución agéntica gobernada por especificaciones.
            </p>
          </aside>

          {/* Right Editorial Content */}
          <div className="meli-monograph-body">
            {/* Case A: Vector Search */}
            <article className="case-block">
              <header className="case-header">
                <span className="case-code">EQUIPO A // RECUPERACIÓN SEMÁNTICA &amp; VECTORES</span>
                <h3 className="case-heading">
                  Del índice invertido al espacio vectorial denso
                </h3>
              </header>

              <div className="case-columns">
                <div className="case-prose">
                  <p>
                    En un catálogo de cientos de millones de publicaciones, la coincidencia exacta de palabras clave (BM25 tradicional) se vuelve ciega cuando el usuario describe una necesidad en lugar del nombre técnico del producto.
                  </p>
                  <p>
                    Participé en el diseño e integración de pipelines de <strong>embeddings densos</strong> e indexación aproximada de vecinos más cercanos (<strong>HNSW</strong>) sobre <code>pgvector</code> y clústeres de <code>Qdrant</code>, expuestos mediante microservicios de baja latencia en <strong>Go</strong> y <strong>Java (Spring Boot)</strong>.
                  </p>
                </div>

                <dl className="case-specs-dl">
                  <div className="dl-row">
                    <dt>Presupuesto p99</dt>
                    <dd>&lt; 30ms en ventana de lectura</dd>
                  </div>
                  <div className="dl-row">
                    <dt>Motor Vectorial</dt>
                    <dd>Qdrant &amp; PostgreSQL (pgvector)</dd>
                  </div>
                  <div className="dl-row">
                    <dt>Estrategia</dt>
                    <dd>Búsqueda híbrida (Léxica + Cosine ANN)</dd>
                  </div>
                  <div className="dl-row">
                    <dt>Servicios</dt>
                    <dd>Go · Java Spring Boot · Kubernetes</dd>
                  </div>
                </dl>
              </div>

              {/* Technical Trace Inspector (Non-AI-Cliché Interactive Log) */}
              <div className="trace-inspector">
                <div className="trace-toolbar">
                  <span className="trace-title">INSPECTOR DE TRAZA VECTORIAL (EJEMPLOS ILUSTRATIVOS)</span>
                  <div className="trace-tabs">
                    {SEARCH_TRACES.map((item, idx) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedTraceIdx(idx)}
                        className={`trace-tab-btn ${selectedTraceIdx === idx ? 'active' : ''}`}
                      >
                        #{idx + 1}: "{item.query.slice(0, 24)}…"
                      </button>
                    ))}
                  </div>
                </div>

                <div className="trace-terminal">
                  <div className="trace-line">
                    <span className="t-key">QUERY_RAW</span>
                    <span className="t-val t-strong">"{trace.query}"</span>
                  </div>
                  <div className="trace-line">
                    <span className="t-key">EMBEDDING</span>
                    <span className="t-val">{trace.vector}</span>
                  </div>
                  <div className="trace-line">
                    <span className="t-key">INDEX_CFG</span>
                    <span className="t-val">{trace.indexParams}</span>
                  </div>
                  <div className="trace-line">
                    <span className="t-key">TIMING_P99</span>
                    <span className="t-val t-accent">{trace.latencyBreakdown}</span>
                  </div>
                  <div className="trace-line">
                    <span className="t-key">BM25_BASELINE</span>
                    <span className="t-val t-muted">{trace.lexicalMatch}</span>
                  </div>
                  <div className="trace-line">
                    <span className="t-key">TOP_NEIGHBOR</span>
                    <span className="t-val t-strong">
                      {trace.topMatch} (cosine={trace.cosineScore})
                    </span>
                  </div>
                  <div className="trace-observation">
                    <span className="obs-label">NOTA TÉCNICA:</span> {trace.note}
                  </div>
                </div>
              </div>
            </article>

            {/* Case B: Agentic Loops & SDD/TDD */}
            <article className="case-block case-block-second">
              <header className="case-header">
                <span className="case-code">EQUIPO B // PLATAFORMA DE AGENTES, SDD &amp; TDD</span>
                <h3 className="case-heading">
                  Loops agénticos deterministas gobernados por contratos formales
                </h3>
              </header>

              <div className="case-columns">
                <div className="case-prose">
                  <p>
                    Un LLM conectado directamente a servicios productivos sin invariantes es un riesgo operativo. En mi segundo equipo dentro de Mercado Libre nos enfocamos en construir la arquitectura de ejecución para <strong>loops agénticos autónomos</strong>.
                  </p>
                  <p>
                    Integramos modelos fundacionales de frontera (Claude, Gemini, GPT, DeepSeek) bajo <strong>Spec-Driven Development (SDD)</strong> y <strong>Test-Driven Development (TDD)</strong>: cada herramienta expuesta al agente tiene esquemas tipados, precondiciones verificables y suites de evaluación continua antes de tocar producción.
                  </p>
                </div>

                <div className="sdd-blueprint">
                  <div className="blueprint-header">CICLO DE EJECUCIÓN Y VERIFICACIÓN</div>
                  <ol className="blueprint-steps">
                    <li>
                      <span className="bp-step-id">01 / SPEC</span>
                      <div>
                        <strong>Contrato formal de entrada/salida (SDD)</strong>
                        <p>Definición explícita de esquemas JSON, permisos e invariantes de dominio antes de implementar el nodo.</p>
                      </div>
                    </li>
                    <li>
                      <span className="bp-step-id">02 / LOOP</span>
                      <div>
                        <strong>Planificación &amp; Tool Calling tipado</strong>
                        <p>El agente razona en múltiples pasos e invoca microservicios internos validando tipos y tiempos de espera.</p>
                      </div>
                    </li>
                    <li>
                      <span className="bp-step-id">03 / EVAL</span>
                      <div>
                        <strong>Aserciones TDD &amp; Guardrails (&gt;95% cov)</strong>
                        <p>Tests deterministas y evaluaciones automatizadas interceptan desviaciones o alucinaciones antes de emitir la respuesta.</p>
                      </div>
                    </li>
                  </ol>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MeliInteractiveStory;
