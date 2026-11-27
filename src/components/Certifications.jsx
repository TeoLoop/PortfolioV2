import React from 'react';
import '../styles/Certifications.css';

const CERTIFICATIONS = [
  {
    year: '2025',
    title: 'Professional Developer',
    issuer: 'Digital House',
    focus: 'Java · Spring Boot · React · MySQL · AWS · Metodologías Ágiles',
    url: 'https://www.linkedin.com/in/lopezmateo/overlay/Certifications/597891503/treasury/?profileId=ACoAACM8HcEB1i-lBh7r2Xs7qdghBuHLbPMpEE0'
  },
  {
    year: '2025',
    title: 'Cloud Computing Architecture',
    issuer: 'Digital House',
    focus: 'AWS · Sistemas Distribuidos · EC2 · S3 · RDS',
    url: 'https://www.linkedin.com/in/lopezmateo/overlay/Certifications/602035571/treasury/?profileId=ACoAACM8HcEB1i-lBh7r2Xs7qdghBuHLbPMpEE0'
  },
  {
    year: '2024',
    title: 'Java Backend Developer',
    issuer: 'Digital House',
    focus: 'Java · Spring Boot · Spring Security · Spring Data · Hibernate',
    url: 'https://www.linkedin.com/in/lopezmateo/overlay/Certifications/602483297/treasury/?profileId=ACoAACM8HcEB1i-lBh7r2Xs7qdghBuHLbPMpEE0'
  },
  {
    year: '2024',
    title: 'Database Developer',
    issuer: 'LinkedIn Learning',
    focus: 'SQL · NoSQL · Indexación · Agregación · Sharding',
    url: 'https://www.linkedin.com/learning/certificates/ab18d5578ea20c9b4d82654bc3055548664d537d69310900bbfb6d4882eeeebc'
  },
  {
    year: '2023',
    title: 'Web Development & Interfaces',
    issuer: 'Digital House',
    focus: 'JavaScript · HTML5 · CSS3 · Sass',
    url: 'https://www.linkedin.com/in/lopezmateo/overlay/Certifications/602741392/treasury/?profileId=ACoAACM8HcEB1i-lBh7r2Xs7qdghBuHLbPMpEE0'
  }
];

const Certifications = () => {
  return (
    <section id="certifications" className="editorial-section">
      <div className="container">
        <div className="editorial-grid">
          <aside className="section-sidebar">
            <span className="section-index">§ 05 — Formación</span>
            <h2 className="section-title">Certificaciones</h2>
            <p className="section-note">
              Acreditaciones técnicas verificables emitidas por instituciones académicas.
            </p>
          </aside>

          <div className="cert-ledger">
            <div className="cert-table-head">
              <span>AÑO</span>
              <span>CERTIFICACIÓN / INSTITUCIÓN</span>
              <span>ÁREAS VALIDADAS</span>
              <span className="text-right">ACTA</span>
            </div>

            {CERTIFICATIONS.map((cert, idx) => (
              <div key={idx} className="cert-row">
                <span className="cert-year">{cert.year}</span>
                <div className="cert-main-cell">
                  <strong className="cert-name">{cert.title}</strong>
                  <span className="cert-org">{cert.issuer}</span>
                </div>
                <span className="cert-focus">{cert.focus}</span>
                <div className="cert-action-cell">
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-link mono-small"
                  >
                    Verificar ↗
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
