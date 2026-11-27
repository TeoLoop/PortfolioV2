import React, { useState } from 'react';
import emailjs from 'emailjs-com';
import '../styles/Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    try {
      navigator.clipboard.writeText('matelopez2830@gmail.com');
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {}
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const templateParams = {
      name: formData.name,
      email: formData.email,
      subject: formData.subject,
      message: formData.message,
      time: new Date().toLocaleString('es-UY')
    };

    try {
      await emailjs.send(
        'service_6kvnydr',
        'template_zffhs07',
        templateParams,
        'XuNOHoLJ_0TG69GXx'
      );
      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      console.error('Error enviando email:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus(null), 5000);
    }
  };

  const isFormValid = formData.name && formData.email && formData.message;

  return (
    <section id="contact" className="editorial-section">
      <div className="container">
        <div className="editorial-grid">
          <aside className="section-sidebar">
            <span className="section-index">§ 06 — Correspondencia</span>
            <h2 className="section-title">Contacto directo</h2>
            <p className="section-note">
              Disponible para conversaciones técnicas, arquitectura de sistemas y colaboraciones selectas.
            </p>
          </aside>

          <div className="contact-layout">
            {/* Left Direct Channels */}
            <div className="contact-channels">
              <p className="contact-intro">
                La vía más rápida es por correo electrónico o LinkedIn. También podés dejar un mensaje directo en el formulario adjunto.
              </p>

              <dl className="channels-ledger">
                <div className="channel-row">
                  <dt>CORREO</dt>
                  <dd>
                    <a href="mailto:matelopez2830@gmail.com" className="inline-link">
                      matelopez2830@gmail.com
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="copy-btn-mini"
                    >
                      [{copiedEmail ? 'Copiado' : 'Copiar'}]
                    </button>
                  </dd>
                </div>

                <div className="channel-row">
                  <dt>TELÉFONO / WA</dt>
                  <dd>
                    <a
                      href="https://wa.me/+59895744084"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-link"
                    >
                      +598 95 744 084 ↗
                    </a>
                  </dd>
                </div>

                <div className="channel-row">
                  <dt>LINKEDIN</dt>
                  <dd>
                    <a
                      href="https://www.linkedin.com/in/lopezmateo/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-link"
                    >
                      linkedin.com/in/lopezmateo ↗
                    </a>
                  </dd>
                </div>

                <div className="channel-row">
                  <dt>GITHUB</dt>
                  <dd>
                    <a
                      href="https://github.com/TeoLoop"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-link"
                    >
                      github.com/TeoLoop ↗
                    </a>
                  </dd>
                </div>

                <div className="channel-row">
                  <dt>BASE</dt>
                  <dd>Montevideo, Uruguay (UTC-3)</dd>
                </div>
              </dl>
            </div>

            {/* Right Minimal Editorial Form */}
            <form onSubmit={handleSubmit} className="editorial-form">
              <div className="form-header-mono">DESPACHO DE MENSAJE</div>

              <div className="form-grid-2">
                <div className="field-block">
                  <label htmlFor="name" className="field-label">
                    NOMBRE *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="field-input"
                    placeholder="Tu nombre"
                    required
                  />
                </div>

                <div className="field-block">
                  <label htmlFor="email" className="field-label">
                    CORREO *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="field-input"
                    placeholder="nombre@dominio.com"
                    required
                  />
                </div>
              </div>

              <div className="field-block">
                <label htmlFor="subject" className="field-label">
                  ASUNTO
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  className="field-input"
                  placeholder="Contexto o motivo de contacto"
                />
              </div>

              <div className="field-block">
                <label htmlFor="message" className="field-label">
                  MENSAJE *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  className="field-textarea"
                  placeholder="Escribí tu consulta..."
                  rows="4"
                  required
                />
              </div>

              {submitStatus && (
                <div className={`dispatch-status ${submitStatus}`}>
                  {submitStatus === 'success'
                    ? 'Mensaje recibido. Te responderé a la brevedad.'
                    : 'No se pudo enviar el formulario. Podés escribir directamente a matelopez2830@gmail.com.'}
                </div>
              )}

              <button
                type="submit"
                disabled={!isFormValid || isSubmitting}
                className="btn-ink submit-btn"
              >
                {isSubmitting ? 'Enviando...' : 'Enviar mensaje →'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
