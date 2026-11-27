import React, { useState, useRef, useEffect } from 'react';
import { Terminal, Send, Sparkles, CornerDownLeft, Zap, Flame, Gamepad2, Copy, Check } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { playClickSound, playAgentSound, playSuccessSound } from '../utils/sound';
import '../styles/AIAgentConsole.css';

const COMMANDS_HELP = [
  { cmd: '/meli', desc: 'Arquitectura de IA, Embeddings y 2 Equipos en Mercado Libre' },
  { cmd: '/humo', desc: 'Vender Humo 1000x: Modo Hype Silicon Valley' },
  { cmd: '/play', desc: 'Lanzar el minijuego retro Neural Runner 2099' },
  { cmd: '/renault', desc: 'Proyecto Cuento Kilómetros con Renault' },
  { cmd: '/stack', desc: 'Resumen de tecnologías, SDD, TDD y Backend' },
  { cmd: '/contact', desc: 'Obtener datos de contacto directo de Mateo' }
];

export const AIAgentConsole = () => {
  const { openArcade, triggerConfetti } = useTheme();
  const [history, setHistory] = useState([
    {
      type: 'system',
      text: "⚡ Mateo López AI Terminal OS [Version 3.2.0-SOTA]\nConectado al cluster de producción de Mercado Libre · Latencia: 18ms\nEscribe un comando o haz clic en los chips rápidos abajo para inspeccionar la arquitectura:"
    }
  ]);
  const [inputVal, setInputVal] = useState('');
  const [copied, setCopied] = useState(false);
  const terminalEndRef = useRef(null);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleCommand = (cmdText) => {
    const raw = (cmdText || inputVal).trim();
    if (!raw) return;

    playClickSound();
    const cleanCmd = raw.toLowerCase();
    const newHistory = [...history, { type: 'user', text: raw }];

    setInputVal('');

    let reply = '';
    let isAction = false;

    if (cleanCmd === '/help') {
      reply = `Comandos disponibles:\n` + COMMANDS_HELP.map(c => `  ${c.cmd}  - ${c.desc}`).join('\n');
    } else if (cleanCmd === '/clear') {
      setHistory([{ type: 'system', text: 'Consola reiniciada.' }]);
      return;
    } else if (cleanCmd === '/meli') {
      reply = `🔥 MERCADO LIBRE AI CORE ARCHITECTURE:
• 2 Equipos de Vanguardia:
  1) Core Semantic Search & Vector Discovery: transición de matching léxico a embeddings densos de 1536 dimensiones en pgvector & Qdrant con latencias sub-30ms p99 a escala masiva regional.
  2) Agentic Platform & Autonomous Workflows: desarrollo de loops agénticos con tool calling, memoria reflexiva y orquestación de modelos SOTA (Claude 3.5, Gemini 2.0, DeepSeek, GPT-4o).
• Metodología de Excelencia: Spec-Driven Development (SDD) formal y Test-Driven Development (TDD) estricto con más del 95% de coverage y evals automatizados.
• Microservicios: Go y Java Spring Boot en Kubernetes.`;
    } else if (cleanCmd === '/humo') {
      reply = `💨 ACTIVANDO MODO VENDE HUMO GALÁCTICO 1000X 🚀:
"No programo código, colapso funciones de onda probabilísticas en el espacio latente de 65,536 dimensiones. Mis microservicios en Go no tienen latencia: devuelven el resultado 0.0001 milisegundos antes de que el usuario envíe la request. Los loops agénticos que diseñé resolvieron la teoría unificada de la física mientras tú leías este mensaje. 100% Humo Grado Militar certificado por Silicon Valley."`;
      isAction = true;
      triggerConfetti();
    } else if (cleanCmd === '/play' || cleanCmd === 'juego' || cleanCmd === 'arcade') {
      reply = `🎮 Abriendo simulación interactiva: Neural Runner 2099...`;
      setTimeout(() => openArcade(), 600);
    } else if (cleanCmd === '/renault') {
      reply = `🚗 CUENTO KILÓMETROS CON RENAULT:
Plataforma desarrollada en colaboración directa con Renault. Integra Inteligencia Artificial para generar dinámicamente audio-cuentos personalizados según los pasajeros y el modelo de vehículo (Kwid, Duster, Arkana, etc.), transformando el trayecto en una experiencia inmersiva.`;
    } else if (cleanCmd === '/stack') {
      reply = `🛠️ TECH STACK RESUMEN:
• AI & Vector: Vector Embeddings (1536-D), pgvector, Qdrant, RAG, Tool Calling, Loops Agénticos.
• Backend: Go (Golang), Java (Spring Boot), REST APIs, Microservicios, Solr, PostgreSQL, MySQL.
• Cloud & DevOps: Docker, Kubernetes, CI/CD, Linux, Prometheus, Grafana.
• Metodologías: Spec-Driven Development (SDD), Test-Driven Development (TDD), Agile/Scrum.
• Frontend: React, JavaScript, Next.js, Tailwind CSS, WebSockets.`;
    } else if (cleanCmd === '/contact') {
      reply = `📬 CONTACTO DIRECTO:
• Email: matelopez2830@gmail.com (o mateolopez.contacto@gmail.com)
• LinkedIn: https://www.linkedin.com/in/lopezmateo/
• GitHub: https://github.com/TeoLoop
¡Hablemos para construir la próxima generación de productos con IA!`;
      navigator.clipboard?.writeText('matelopez2830@gmail.com');
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } else {
      reply = `Comando no reconocido: "${raw}". Escribe /help o haz clic en los accesos rápidos.`;
    }

    setTimeout(() => {
      playAgentSound();
      setHistory([...newHistory, { type: 'bot', text: reply }]);
      if (isAction) playSuccessSound();
    }, 250);
  };

  return (
    <div className="agent-console-box">
      {/* Console Top Window Bar */}
      <div className="console-window-bar">
        <div className="window-dots">
          <span className="dot-red"></span>
          <span className="dot-yellow"></span>
          <span className="dot-green"></span>
        </div>
        <div className="window-title">
          <Terminal size={14} className="text-accent" />
          <span>teo-ai-terminal: ~/mercado-libre-core (zsh)</span>
        </div>
        <div className="window-status-pill">
          <span className="status-dot"></span>
          <span>ONLINE</span>
        </div>
      </div>

      {/* Terminal Output */}
      <div className="console-body">
        {history.map((item, idx) => (
          <div key={idx} className={`console-line line-${item.type}`}>
            {item.type === 'user' && <span className="prompt-symbol">teo@meli:~$ </span>}
            <pre className="line-content">{item.text}</pre>
          </div>
        ))}
        <div ref={terminalEndRef} />
      </div>

      {/* Quick Action Chips */}
      <div className="console-quick-chips">
        {COMMANDS_HELP.map((c, idx) => (
          <button 
            key={idx} 
            className="quick-chip-btn"
            onClick={() => handleCommand(c.cmd)}
          >
            <strong>{c.cmd}</strong>
            <span className="chip-desc">{c.desc.split(':')[0]}</span>
          </button>
        ))}
      </div>

      {/* Command Input Form */}
      <form 
        className="console-input-row"
        onSubmit={(e) => { e.preventDefault(); handleCommand(); }}
      >
        <span className="input-prompt">teo@meli:~$</span>
        <input 
          type="text"
          className="console-input"
          placeholder="Escribe un comando (/meli, /humo, /play, /stack)..."
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
        />
        <button type="submit" className="console-submit-btn">
          <CornerDownLeft size={16} />
        </button>
      </form>
    </div>
  );
};

export default AIAgentConsole;
