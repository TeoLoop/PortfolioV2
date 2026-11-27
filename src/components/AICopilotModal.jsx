import React, { useState, useRef, useEffect } from 'react';
import { 
  X, 
  Send, 
  Bot, 
  User, 
  Sparkles, 
  Gamepad2, 
  Terminal, 
  Zap, 
  Wand2, 
  ArrowRight,
  ShieldCheck,
  Cpu
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { playClickSound, playAgentSound, playSuccessSound } from '../utils/sound';
import '../styles/AICopilotModal.css';

const PRESET_QUESTIONS = [
  "🧠 ¿Cómo trabaja Mateo con IA y Embeddings en Mercado Libre?",
  "⚡ ¿En qué consisten sus 2 equipos y los loops agénticos?",
  "🏎️ ¿Qué desarrolló con Renault en Cuento Kilómetros?",
  "🎮 ¡Lanza el jueguito Arcade de Mateo!",
  "💻 Activa el modo Cyber / Hacker"
];

const INITIAL_MESSAGES = [
  {
    sender: 'bot',
    text: "¡Hola! Soy **Teo AI Agent**, el copilot interactivo del portafolio de Mateo López. Puedo responderte sobre su trayectoria con **IA, Embeddings y Bases de Datos Vectoriales en Mercado Libre**, sus proyectos de alto impacto, o ejecutar herramientas interactivas en vivo. ¿Qué te gustaría saber?"
  }
];

export const AICopilotModal = () => {
  const { 
    isCopilotOpen, 
    closeCopilot, 
    openArcade, 
    toggleCyberMode, 
    triggerConfetti 
  } = useTheme();

  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [inputVal, setInputVal] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isCopilotOpen) {
      scrollToBottom();
    }
  }, [messages, isCopilotOpen]);

  const handleSend = (userText) => {
    const query = (userText || inputVal).trim();
    if (!query) return;

    playClickSound();
    const newMessages = [...messages, { sender: 'user', text: query }];
    setMessages(newMessages);
    setInputVal('');
    setIsTyping(true);

    setTimeout(() => {
      generateAIResponse(query, newMessages);
    }, 600);
  };

  const generateAIResponse = (query, currentMessages) => {
    playAgentSound();
    const lower = query.toLowerCase();

    let reply = "";
    let toolExecution = null;

    if (lower.includes('juego') || lower.includes('jueguito') || lower.includes('arcade') || lower.includes('game')) {
      reply = "🎮 **¡Llamando Tool `launch_arcade_game()`!** Abriendo el minijuego retro *Agentic Runner 2099*. ¡Prepárate para esquivar alucinaciones y recolectar embeddings!";
      toolExecution = () => {
        setTimeout(() => {
          closeCopilot();
          openArcade();
        }, 1000);
      };
    } else if (lower.includes('cyber') || lower.includes('hacker') || lower.includes('modo dios')) {
      reply = "⚡ **¡Llamando Tool `toggle_cyber_mode()`!** Activando la matriz neural y el HUD de telemetría de Mateo.";
      toolExecution = () => {
        toggleCyberMode();
      };
    } else if (lower.includes('mercado libre') || lower.includes('meli') || lower.includes('embedding') || lower.includes('vector') || lower.includes('humo')) {
      reply = `🔥 **En Mercado Libre, Mateo opera en el núcleo de la inteligencia artificial de escala masiva:**
      
• **2 Equipos Clave:** Pasó por **Core AI Search & Semantic Retrieval** (migrando el motor de búsqueda a representaciones de vectores densos de 1536 dimensiones) y por **Agentic Engineering Platform** (orquestando flujos agénticos autónomos con self-reflection).
• **Vector Databases:** Implementación y consultas semánticas de sub-30ms sobre **pgvector y Qdrant** para millones de productos.
• **Loops Agénticos & SOTA LLMs:** Orquestación de modelos de vanguardia (Claude 3.5, Gemini 1.5/2.0, GPT-4o, DeepSeek) con tool calling estructurado.
• **Metodología Religiosa:** **SDD (Spec-Driven Development)** y **TDD (Test-Driven Development)** con evals automáticos y tests contractuales estrictos sobre microservicios en **Go y Java Spring Boot**.`;
    } else if (lower.includes('renault') || lower.includes('cuento') || lower.includes('kilómetro') || lower.includes('kilometro')) {
      reply = `🚗 **Cuento Kilómetros con Renault:**
Mateo diseñó y desarrolló la plataforma interactiva en conjunto directo con Renault. Integra inteligencia artificial para generar automáticamente audio-cuentos infantiles personalizados basados en los integrantes de la familia y el modelo de vehículo Renault seleccionado (Kwid, Duster, Arkana, etc.), transformando el viaje familiar en una experiencia inmersiva.`;
    } else if (lower.includes('contacto') || lower.includes('email') || lower.includes('contratar') || lower.includes('linkedin')) {
      reply = `📬 **Contacto Directo con Mateo López:**
• **LinkedIn:** [linkedin.com/in/lopezmateo](https://www.linkedin.com/in/lopezmateo/)
• **GitHub:** [github.com/TeoLoop](https://github.com/TeoLoop)
• **Email:** mateolopez.contacto@gmail.com
¿Quieres que hagamos llover confeti para celebrar una futura entrevista?`;
      toolExecution = () => {
        triggerConfetti();
      };
    } else if (lower.includes('confeti') || lower.includes('fiesta')) {
      reply = "🎉 **¡Tool `trigger_confetti()` ejecutado con éxito!** ¡Celebramos la ingeniería de clase mundial!";
      toolExecution = () => {
        triggerConfetti();
      };
    } else {
      reply = `Mateo es un Software Engineer de alto impacto en Mercado Libre, especializado en **IA Generativa, Embeddings, Bases de Datos Vectoriales, Loops Agénticos, SDD y TDD**. Combina arquitectura backend robusta (Java Spring Boot, Go, Microservicios, Docker, K8s) con frontend moderno e interactivo (React). ¿Te gustaría probar el simulador de embeddings en la sección de Experiencia o jugar al minijuego arcade?`;
    }

    setMessages([...currentMessages, { sender: 'bot', text: reply }]);
    setIsTyping(false);
    playSuccessSound();

    if (toolExecution) {
      toolExecution();
    }
  };

  if (!isCopilotOpen) return null;

  return (
    <div className="copilot-overlay">
      <div className="copilot-modal">
        {/* Header */}
        <div className="copilot-header">
          <div className="copilot-branding">
            <div className="copilot-avatar-icon">
              <Bot size={20} />
            </div>
            <div>
              <div className="copilot-title">
                <span>Mateo AI Copilot</span>
                <span className="copilot-status-badge">SOTA ONLINE</span>
              </div>
              <div className="copilot-subtitle">Mercado Libre AI Agent · Embeddings & Tool Calling</div>
            </div>
          </div>
          <button className="copilot-close-btn" onClick={closeCopilot}>
            <X size={20} />
          </button>
        </div>

        {/* Messages Body */}
        <div className="copilot-messages">
          {messages.map((m, idx) => (
            <div key={idx} className={`copilot-bubble-wrap ${m.sender === 'user' ? 'user-wrap' : 'bot-wrap'}`}>
              <div className="bubble-icon">
                {m.sender === 'user' ? <User size={16} /> : <Bot size={16} />}
              </div>
              <div className={`copilot-bubble ${m.sender === 'user' ? 'user-bubble' : 'bot-bubble'}`}>
                <div className="bubble-content" dangerouslySetInnerHTML={{ __html: formatMarkdown(m.text) }} />
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="copilot-bubble-wrap bot-wrap">
              <div className="bubble-icon"><Bot size={16} /></div>
              <div className="copilot-bubble bot-bubble typing-bubble">
                <span className="typing-dot"></span>
                <span className="typing-dot"></span>
                <span className="typing-dot"></span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Prompt Suggestions */}
        <div className="copilot-suggestions">
          <div className="suggestions-scroll">
            {PRESET_QUESTIONS.map((q, idx) => (
              <button key={idx} className="suggestion-pill" onClick={() => handleSend(q)}>
                {q}
              </button>
            ))}
          </div>
        </div>

        {/* Input Bar */}
        <form 
          className="copilot-input-bar" 
          onSubmit={(e) => { e.preventDefault(); handleSend(); }}
        >
          <input
            type="text"
            className="copilot-input"
            placeholder="Pregúntale al Copilot sobre IA, Mercado Libre o pide una tool..."
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
          />
          <button type="submit" className="copilot-send-btn" disabled={!inputVal.trim()}>
            <Send size={16} />
          </button>
        </form>
      </div>
    </div>
  );
};

function formatMarkdown(text) {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/`(.*?)`/g, '<code>$1</code>')
    .replace(/\n/g, '<br/>');
}

export default AICopilotModal;
