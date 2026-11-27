import React from 'react';
import '../styles/MeliInteractiveStory.css';

export const MeliInteractiveStory = () => {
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
                    En sistemas distribuidos de alta escala, la búsqueda léxica tradicional por coincidencia exacta de términos resulta insuficiente frente a lenguaje natural, ambigüedad semántica o consultas complejas de dominio.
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
                    <dd>Recuperación híbrida (Léxica + Cosine ANN)</dd>
                  </div>
                  <div className="dl-row">
                    <dt>Servicios</dt>
                    <dd>Go · Java Spring Boot · Kubernetes</dd>
                  </div>
                </dl>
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
