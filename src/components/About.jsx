import React from 'react';
import { Code2, Zap, Heart, Target, Cpu, Sparkles, ShieldCheck, Database } from 'lucide-react';
import '../styles/About.css'

const About = () => {
  const stats = [
    { number: '3+', label: 'Años de experiencia', icon: Target },
    { number: '2', label: 'Equipos en Mercado Libre', icon: Cpu },
    { number: '1536-D', label: 'Espacios Vectoriales', icon: Database },
    { number: '98%+', label: 'TDD & SDD Compliance', icon: ShieldCheck }
  ];

  const interests = [
    'Embeddings & Vector Databases',
    'Loops Agénticos Autónomos',
    'Spec-Driven Development (SDD)',
    'Test-Driven Development (TDD)',
    'Modelos SOTA (Claude, Gemini, GPT)',
    'Microservicios en Go & Java'
  ];

  return (
    <section id="about" className="section">
      <div className="container">
        <div className="about-content">
          <div className="about-text">
            <div className="section-header">
              <h2 className="heading-2 mb-4">
                <span className="text-accent">01.</span> Sobre mí
              </h2>
              <p className="text-large text-secondary mb-8">
                Software Engineer en Mercado Libre impulsando sistemas de Inteligencia Artificial de clase mundial
              </p>
            </div>

            <div className="about-description">
              <p className="text-base mb-6">
                Ingeniero de software con más de 3 años de experiencia en desarrollo, arquitectura y optimización de sistemas distribuidos de alto volumen. Actualmente en <strong>Mercado Libre</strong>, he transitado por <strong>2 equipos estratégicos</strong>, especializándome en <strong>embeddings densos, bases de datos vectoriales (pgvector, Qdrant)</strong> y motores de búsqueda semántica de latencia ultra-baja (&lt;30ms).
              </p>

              <p className="text-base mb-6">
                Diseño e implemento <strong>loops agénticos autónomos</strong> integrando los últimos modelos fundacionales del mundo (Claude 3.5, Gemini 1.5/2.0, GPT-4o, DeepSeek) con metodologías de ingeniería rigurosas: <strong>Spec-Driven Development (SDD)</strong> y <strong>Test-Driven Development (TDD)</strong> con evaluaciones automatizadas continuas.
              </p>

              <p className="text-base mb-8">
                Cuento con sólida experiencia construyendo microservicios resilientes en <strong>Java (Spring Boot)</strong> y <strong>Go</strong>, desplegados en entornos cloud con Docker y Kubernetes, combinando excelencia técnica con un enfoque implacable en el impacto de negocio.
              </p>

              <div className="interests">
                <h3 className="heading-4 mb-4">Áreas de especialidad:</h3>
                <div className="interests-grid">
                  {interests.map((interest, index) => (
                    <div key={index} className="interest-item">
                      <span className="text-accent">▸</span>
                      <span>{interest}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="about-visual">
            <div className="stats-container">
              {stats.map(({ number, label, icon: Icon }, index) => (
                <div key={index} className="stat-card">
                  <div className="stat-icon">
                    <Icon size={24} />
                  </div>
                  <div className="stat-content">
                    <div className="stat-number">{number}</div>
                    <div className="stat-label">{label}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="about-image">
              <div className="image-container">
                <div className="image-bg"></div>
                <div className="image-content">
                  <div className="code-snippet">
                    <div className="code-line">
                      <span className="code-keyword">const</span>
                      <span className="code-variable"> developer</span>
                      <span className="code-operator"> = </span>
                      <span className="code-brace">{'{'}</span>
                    </div>
                    <div className="code-line code-indent">
                      <span className="code-property">name</span>
                      <span className="code-operator">: </span>
                      <span className="code-string">'Mateo López'</span>
                      <span className="code-operator">,</span>
                    </div>
                    <div className="code-line code-indent">
                      <span className="code-property">passion</span>
                      <span className="code-operator">: </span>
                      <span className="code-string">'Code & Coffee'</span>
                      <span className="code-operator">,</span>
                    </div>
                    <div className="code-line code-indent">
                      <span className="code-property">status</span>
                      <span className="code-operator">: </span>
                      <span className="code-string">'Always Learning'</span>
                    </div>
                    <div className="code-line">
                      <span className="code-brace">{'}'}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;