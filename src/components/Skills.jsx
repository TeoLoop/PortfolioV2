import React, { useState, useEffect, useRef } from 'react';
import { Code, Database, Server, Palette, Wrench, Cloud, Sparkles, Cpu, Zap, Brain } from 'lucide-react';
import '../styles/Skills.css'


const Skills = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  const skillCategories = [
    {
      title: 'IA Generativa & Agentic Systems',
      icon: Sparkles,
      skills: [
        { name: 'Vector Embeddings (1536-D)', level: 95, color: '#10B981' },
        { name: 'Vector DBs (pgvector / Qdrant)', level: 92, color: '#06B6D4' },
        { name: 'Loops Agénticos & Tool Calling', level: 94, color: '#A855F7' },
        { name: 'SDD (Spec-Driven) & TDD', level: 96, color: '#3B82F6' },
        { name: 'SOTA LLMs (Claude, Gemini, GPT-4o)', level: 92, color: '#F59E0B' },
        { name: 'RAG Avanzado & Búsqueda Semántica', level: 95, color: '#10B981' }
      ]
    },
    {
      title: 'Frontend',
      icon: Code,
      skills: [
        { name: 'React', level: 85, color: '#61DAFB' },
        { name: 'JavaScript', level: 88, color: '#FFCA28' },
        { name: 'HTML5/CSS3', level: 95, color: '#E34F26' },
        { name: 'Tailwind CSS', level: 90, color: '#06B6D4' }
      ]
    },
    {
      title: 'Backend',
      icon: Server,
      skills: [
        { name: 'Java & Spring Boot', level: 88, color: '#DC382D' },
        { name: 'Go (Golang)', level: 80, color: '#00ADD8' },
        { name: 'REST APIs & Event-Driven', level: 94, color: '#FF6B35' },
        { name: 'Python', level: 70, color: '#3776AB' }
      ]
    },
    {
      title: 'Base de Datos',
      icon: Database,
      skills: [
        { name: 'MSSQL', level: 85, color: '#336791' },
        { name: 'PostgreSQL', level: 85, color: '#3B82F6' },
        { name: 'MongoDB', level: 62, color: '#47A248' },
        { name: 'MySQL', level: 85, color: '#4479A1' },
        { name: 'SolR', level: 70, color: '#ee4917ff' }
      ]
    },
    {
      title: 'DevOps & Cloud',
      icon: Cloud,
      skills: [
        { name: 'AWS', level: 45, color: '#FF9900' },
        { name: 'Docker', level: 80, color: '#2496ED' },
        { name: 'Kubernetes', level: 70, color: '#326CE5' },
        { name: 'Git', level: 95, color: '#F05032' },
        { name: 'CI/CD', level: 40, color: '#326CE5' }
      ]
    },
    {
      title: 'Observabilidad',
      icon: Palette,
      skills: [
        { name: 'Prometheus', level: 80, color: '#FF6B6B' },
        { name: 'Grafana', level: 95, color: '#4ECDC4' },
        { name: 'Elasticsearch', level: 75, color: '#96CEB4' },
        { name: 'Kibana', level: 85, color: '#FFEAA7' }
      ]
    },
    {
      title: 'Herramientas',
      icon: Wrench,
      skills: [
        { name: 'VS Code', level: 95, color: '#007ACC' },
        { name: 'Figma', level: 80, color: '#F24E1E' },
        { name: 'Postman', level: 85, color: '#FF6C37' },
        { name: 'Jira', level: 85, color: '#FF6C37' }
      ]
    },
    {
      title: 'Design & UX',
      icon: Palette,
      skills: [
        { name: 'UI/UX Design', level: 80, color: '#FF6B6B' },
        { name: 'Responsive Design', level: 95, color: '#4ECDC4' },
        { name: 'User Research', level: 75, color: '#96CEB4' },
        { name: 'Accessibility', level: 85, color: '#FFEAA7' }
      ]
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        console.log('Is intersecting:', entry.isIntersecting);
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.05}
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section id="skills" className="section" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <h2 className="heading-2 mb-4">
            <span className="text-accent">03.</span> Habilidades
          </h2>
          <p className="text-large text-secondary mb-12">
            Tecnologías y herramientas que domino para crear soluciones completas
          </p>
        </div>

        <div className="skills-grid">
          {skillCategories.map((category, categoryIndex) => {
            const Icon = category.icon;
            return (
              <div key={categoryIndex} className="skill-category">
                <div className="category-header">
                  <div className="category-icon">
                    <Icon size={24} />
                  </div>
                  <h3 className="heading-4">{category.title}</h3>
                </div>
                
                <div className="skills-list-chips">
                  {category.skills.map((skill, skillIndex) => (
                    <span key={skillIndex} className="skill-chip">
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="skills-summary">
          <div className="summary-card">
            <h3 className="heading-3 mb-4">Filosofía de desarrollo</h3>
            <p className="text-base text-secondary mb-6">
              Creo en el desarrollo centrado en el usuario, código limpio y escalable, 
              y el aprendizaje continuo. Mi enfoque combina las mejores prácticas 
              técnicas con una comprensión profunda de las necesidades del negocio.
            </p>
            <div className="principles">
              <div className="principle">
                <span className="principle-icon">🎯</span>
                <span>Enfoque en resultados</span>
              </div>
              <div className="principle">
                <span className="principle-icon">🔧</span>
                <span>Código mantenible</span>
              </div>
              <div className="principle">
                <span className="principle-icon">🚀</span>
                <span>Optimización continua</span>
              </div>
              <div className="principle">
                <span className="principle-icon">👥</span>
                <span>Colaboración efectiva</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;