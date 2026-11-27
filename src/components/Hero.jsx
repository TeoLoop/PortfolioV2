import React from 'react';
import FotoPerfil from '../assets/FP.jpg';
import '../styles/Hero.css';

const Hero = () => {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="about" className="masthead-section">
      <div className="container">
        {/* Top Metadata Ledger */}
        <div className="masthead-meta-row">
          <span className="mono-meta">ÍNDICE DE OBRA & ARQUITECTURA — ED. 2025/26</span>
          <span className="mono-meta">MONTEVIDEO, URUGUAY (34°54′S 56°09′O)</span>
        </div>

        <div className="masthead-layout">
          {/* Editorial Main Column */}
          <div className="masthead-copy">
            <h1 className="masthead-title">
              Ingeniería de software, recuperación{' '}
              <span className="serif-italic">vectorial</span> y sistemas{' '}
              <span className="serif-italic">agénticos</span> en producción.
            </h1>

            <div className="masthead-prose">
              <p className="prose-lead">
                Soy <strong>Mateo López</strong>, ingeniero de software en{' '}
                <strong>Mercado Libre</strong>. Trabajo en la infraestructura detrás de la
                búsqueda semántica y la ejecución de agentes autónomos a escala regional.
              </p>

              <p>
                Mi recorrido en Mercado Libre abarca dos equipos de plataforma: primero en el
                paso de búsqueda léxica tradicional a <strong>espacios vectoriales densos</strong>{' '}
                (embeddings, índices HNSW sobre <code>pgvector</code> y <code>Qdrant</code> con
                presupuestos de latencia p99 debajo de 30ms); y actualmente en el diseño de{' '}
                <strong>loops agénticos</strong> que orquestan modelos fundacionales bajo
                contratos estrictos de especificación (<strong>SDD</strong>) y pruebas
                deterministas (<strong>TDD</strong>).
              </p>

              <p>
                Escribo microservicios en <strong>Go</strong> y <strong>Java (Spring Boot)</strong>{' '}
                pensados para soportar tráfico real, donde la claridad del contrato importa más
                que la moda del framework.
              </p>
            </div>

            <div className="masthead-actions">
              <button
                type="button"
                onClick={() => scrollTo('meli-story')}
                className="btn-ink"
              >
                Leer notas de arquitectura (MELI) →
              </button>

              <a href="/MateoLopezCV.pdf" download className="btn-outline">
                Curriculum Vitae (PDF)
              </a>
            </div>

            <div className="masthead-links-bar">
              <a
                href="https://github.com/TeoLoop"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-link mono-small"
              >
                github.com/TeoLoop ↗
              </a>
              <span className="dot-sep">/</span>
              <a
                href="https://www.linkedin.com/in/lopezmateo/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-link mono-small"
              >
                linkedin.com/in/lopezmateo ↗
              </a>
              <span className="dot-sep">/</span>
              <a
                href="mailto:matelopez2830@gmail.com"
                className="inline-link mono-small"
              >
                matelopez2830@gmail.com
              </a>
            </div>
          </div>

          {/* Archival Portrait Frame */}
          <figure className="masthead-figure">
            <div className="figure-frame">
              <img
                src={FotoPerfil}
                alt="Retrato de Mateo López"
                className="figure-img"
              />
            </div>
            <figcaption className="figure-caption">
              <div className="caption-row">
                <span className="caption-ref">FIG. 01</span>
                <span className="caption-subject">Mateo López — Montevideo</span>
              </div>
              <div className="caption-row caption-sub">
                <span>Rol actual: Software Engineer @ Mercado Libre</span>
              </div>
            </figcaption>
          </figure>
        </div>

        {/* Bottom Architectural Ledger */}
        <div className="masthead-ledger">
          <div className="ledger-cell">
            <span className="ledger-key">01 / ACTUALIDAD</span>
            <span className="ledger-val">Mercado Libre (2 equipos core)</span>
          </div>
          <div className="ledger-cell">
            <span className="ledger-key">02 / ESPECIALIDAD</span>
            <span className="ledger-val">Vector Search · Runtimes Agénticos</span>
          </div>
          <div className="ledger-cell">
            <span className="ledger-key">03 / LENGUAJES BASE</span>
            <span className="ledger-val">Go · Java (Spring Boot) · SQL · JS/TS</span>
          </div>
          <div className="ledger-cell">
            <span className="ledger-key">04 / METODOLOGÍA</span>
            <span className="ledger-val">Spec-Driven (SDD) &amp; TDD (&gt;95%)</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
