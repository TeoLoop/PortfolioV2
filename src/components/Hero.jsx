import React, { useEffect, useState } from 'react';
import { 
  ArrowDown, 
  Github, 
  Linkedin, 
  Mail, 
  Download, 
  Zap, 
  Gamepad2, 
  Bot, 
  Sparkles, 
  ShieldCheck, 
  Database 
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { playClickSound } from '../utils/sound';
import '../styles/Hero.css';
import FotoPerfil from '../assets/FP.jpg';

const Hero = () => {
  const { openArcade, openCopilot } = useTheme();
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(140);

  const titles = [
    'Software Engineer @ Mercado Libre',
    'Especialista en IA & Embeddings Vectoriales',
    'Loops Agénticos, SDD & TDD',
    'Backend Engineer · Go & Java Spring Boot'
  ];

  useEffect(() => {
    const handleType = () => {
      const current = loopNum % titles.length;
      const fullText = titles[current];

      setText(isDeleting
        ? fullText.substring(0, text.length - 1)
        : fullText.substring(0, text.length + 1)
      );

      setTypingSpeed(isDeleting ? 25 : 120);

      if (!isDeleting && text === fullText) {
        setTimeout(() => setIsDeleting(true), 1300);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };

    const timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, typingSpeed, titles]);

  const scrollToNext = () => {
    playClickSound();
    document.getElementById('about').scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToSection = (id) => {
    playClickSound();
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="hero-section">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            {/* Live Status Badges */}
            <div className="hero-badges-row animate-fade-in-up">
              <span className="hero-live-badge">
                <span className="live-dot-pulse"></span>
                Software Engineer @ Mercado Libre (AI Core)
              </span>
              <span className="hero-tag-badge">
                <Zap size={13} className="text-accent" />
                Embeddings & Loops Agénticos
              </span>
            </div>

            <div className="hero-greeting animate-fade-in-up">
              <span className="text-accent">Hola, soy</span>
            </div>

            <h1 className="hero-name animate-fade-in-up">
              Mateo López
            </h1>

            <div className="hero-title animate-fade-in-up">
              <span className="typing-text">{text}</span>
              <span className="cursor">|</span>
            </div>

            <p className="hero-description animate-fade-in-up">
              Software Engineer en <strong>Mercado Libre</strong> operando en la frontera de la Inteligencia Artificial. Trayectoria en <strong>2 equipos de alto impacto</strong>: desde búsqueda semántica sobre <strong>espacios vectoriales densos</strong> y bases de datos vectoriales (pgvector, Qdrant), hasta la orquestación de <strong>loops agénticos autónomos</strong> con los últimos modelos SOTA, rigurosidad metodológica con <strong>SDD (Spec-Driven Development)</strong> y <strong>TDD (Test-Driven Development)</strong>, y microservicios escalables en <strong>Go y Java Spring Boot</strong>.
            </p>

            {/* Quick Interactive Actions */}
            <div className="hero-actions animate-fade-in-up">
              <button
                onClick={() => scrollToSection('experience')}
                className="btn btn-primary"
              >
                <Zap size={18} />
                Explorar AI Mercado Libre
              </button>

              <button
                onClick={() => openArcade()}
                className="btn btn-arcade"
                title="Jugar minijuego retro"
              >
                <Gamepad2 size={18} />
                🎮 Jugar Arcade
              </button>

              <button
                onClick={() => openCopilot()}
                className="btn btn-copilot"
                title="Hablar con el agente de Mateo"
              >
                <Bot size={18} />
                🤖 Preguntar a Copilot
              </button>

              <a href="/MateoLopezCV.pdf" download>
                <button className="btn btn-secondary">
                  <Download size={18} />
                  CV
                </button>
              </a>
            </div>

            {/* Social Links */}
            <div className="hero-social animate-fade-in-up">
              <a
                href="https://github.com/TeoLoop"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                aria-label="GitHub"
              >
                <Github size={22} />
              </a>
              <a
                href="https://www.linkedin.com/in/lopezmateo/"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                aria-label="LinkedIn"
              >
                <Linkedin size={22} />
              </a>
              <a
                href="mailto:matelopez2830@gmail.com"
                className="social-link"
                aria-label="Email"
              >
                <Mail size={22} />
              </a>
              <span className="social-hint">· Presiona <strong>⌘K</strong> o <strong>Ctrl+K</strong> para comandos rápidos</span>
            </div>
          </div>

          {/* Hero Visual Avatar with Live Telemetry */}
          <div className="hero-visual animate-slide-in-right">
            <div className="hero-avatar">
              <div className="avatar-bg"></div>
              <div className="avatar-content">
                <img src={FotoPerfil} alt="Mateo López" className="avatar-image" />
              </div>
              
              {/* Floating Tech Chips */}
              <div className="avatar-floating-chip chip-top-left">
                <Database size={14} className="text-accent" />
                <span>Vector DBs</span>
              </div>
              <div className="avatar-floating-chip chip-bottom-right">
                <ShieldCheck size={14} className="text-accent" />
                <span>SDD · TDD</span>
              </div>
              <div className="avatar-floating-chip chip-bottom-left">
                <Sparkles size={14} className="text-accent" />
                <span>Agentic Loops</span>
              </div>
            </div>
          </div>
        </div>

        <button
          onClick={scrollToNext}
          className="scroll-indicator"
          aria-label="Scroll to next section"
        >
          <ArrowDown size={24} />
        </button>
      </div>
    </section>
  );
};

export default Hero;
