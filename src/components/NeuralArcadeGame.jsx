import React, { useEffect, useRef, useState, useCallback } from 'react';
import { X, Play, RotateCcw, Volume2, VolumeX, Trophy, Zap, Shield, Sparkles } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { 
  playClickSound, 
  playLaserSound, 
  playCoinSound, 
  playPowerupSound, 
  playExplosionSound, 
  playGameOverSound 
} from '../utils/sound';
import '../styles/NeuralArcadeGame.css';

const ITEM_TYPES = [
  { type: 'embedding', label: 'Vector Embedding', symbol: '💎', score: 100, color: '#10b981', isHazard: false },
  { type: 'agentic', label: 'Agentic Loop', symbol: '⚡', score: 200, color: '#a855f7', isHazard: false },
  { type: 'tdd', label: 'TDD Pass', symbol: '🛡️', score: 150, color: '#06b6d4', isHazard: false },
  { type: 'sdd', label: 'SDD Spec', symbol: '📋', score: 250, color: '#3b82f6', isHazard: false },
  { type: 'sota', label: 'SOTA Model (2x Multiplier)', symbol: '⭐', score: 400, color: '#f59e0b', isHazard: false, isMultiplier: true },
  { type: 'hallucination', label: 'AI Hallucination', symbol: '👾', score: -100, color: '#ef4444', isHazard: true, damage: 1 },
  { type: 'leak', label: 'Memory Leak', symbol: '⚠️', score: -50, color: '#f97316', isHazard: true, damage: 1 }
];

const NeuralArcadeGame = () => {
  const { isArcadeOpen, closeArcade, soundMuted, toggleSoundEffect, triggerConfetti } = useTheme();
  const canvasRef = useRef(null);
  
  const [gameState, setGameState] = useState('menu'); // 'menu' | 'playing' | 'gameover'
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => {
    try {
      return parseInt(localStorage.getItem('arcade_high_score') || '0', 10);
    } catch (e) {
      return 0;
    }
  });
  const [lives, setLives] = useState(3);
  const [multiplier, setMultiplier] = useState(1);
  const [streak, setStreak] = useState(0);

  // Engine state refs to avoid closure stale state in requestAnimationFrame
  const engineRef = useRef({
    player: { x: 250, y: 460, width: 44, height: 44, speed: 7 },
    keys: { left: false, right: false },
    items: [],
    particles: [],
    spawnTimer: 0,
    animFrame: null,
    score: 0,
    lives: 3,
    multiplier: 1,
    streak: 0,
    gameLoopRunning: false
  });

  const resetGame = useCallback(() => {
    const engine = engineRef.current;
    engine.player.x = 220;
    engine.items = [];
    engine.particles = [];
    engine.score = 0;
    engine.lives = 3;
    engine.multiplier = 1;
    engine.streak = 0;
    engine.spawnTimer = 0;
    setScore(0);
    setLives(3);
    setMultiplier(1);
    setStreak(0);
  }, []);

  const startGame = useCallback(() => {
    playLaserSound();
    resetGame();
    setGameState('playing');
    engineRef.current.gameLoopRunning = true;
  }, [resetGame]);

  // Handle controls
  useEffect(() => {
    if (!isArcadeOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        engineRef.current.keys.left = true;
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        engineRef.current.keys.right = true;
      }
    };

    const handleKeyUp = (e) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        engineRef.current.keys.left = false;
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        engineRef.current.keys.right = false;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [isArcadeOpen]);

  // Canvas main game loop
  useEffect(() => {
    if (!isArcadeOpen || gameState !== 'playing') {
      if (engineRef.current.animFrame) {
        cancelAnimationFrame(engineRef.current.animFrame);
      }
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const engine = engineRef.current;
    engine.gameLoopRunning = true;

    // Helper: spawn particle burst
    const spawnParticles = (x, y, color, count = 12) => {
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 4 + 1;
        engine.particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          radius: Math.random() * 3 + 1.5,
          color,
          alpha: 1,
          decay: Math.random() * 0.03 + 0.02
        });
      }
    };

    let lastTime = performance.now();

    const loop = (currentTime) => {
      const dt = (currentTime - lastTime) / 1000;
      lastTime = currentTime;

      // Update player position
      if (engine.keys.left) {
        engine.player.x -= engine.player.speed;
        if (engine.player.x < 10) engine.player.x = 10;
      }
      if (engine.keys.right) {
        engine.player.x += engine.player.speed;
        if (engine.player.x > canvas.width - engine.player.width - 10) {
          engine.player.x = canvas.width - engine.player.width - 10;
        }
      }

      // Spawn falling items
      engine.spawnTimer += dt;
      if (engine.spawnTimer > 0.65) {
        engine.spawnTimer = 0;
        const randomType = ITEM_TYPES[Math.floor(Math.random() * ITEM_TYPES.length)];
        const spawnX = Math.random() * (canvas.width - 40) + 10;
        engine.items.push({
          ...randomType,
          x: spawnX,
          y: -30,
          speed: Math.random() * 90 + 130 + (engine.score / 200) * 10,
          radius: 16
        });
      }

      // Update items & collision detection
      for (let i = engine.items.length - 1; i >= 0; i--) {
        const item = engine.items[i];
        item.y += item.speed * dt;

        // Collision with player
        const px = engine.player.x + engine.player.width / 2;
        const py = engine.player.y + engine.player.height / 2;
        const dist = Math.hypot(px - item.x, py - item.y);

        if (dist < item.radius + engine.player.width / 2) {
          // Collided!
          if (item.isHazard) {
            playExplosionSound();
            spawnParticles(item.x, item.y, '#ef4444', 16);
            engine.lives -= 1;
            engine.streak = 0;
            engine.multiplier = 1;
            setLives(engine.lives);
            setStreak(0);
            setMultiplier(1);

            if (engine.lives <= 0) {
              // Game Over
              playGameOverSound();
              engine.gameLoopRunning = false;
              setGameState('gameover');
              if (engine.score > highScore) {
                setHighScore(engine.score);
                try {
                  localStorage.setItem('arcade_high_score', engine.score.toString());
                } catch (e) {}
                triggerConfetti();
              }
              return;
            }
          } else {
            // Good item
            if (item.isMultiplier) {
              playPowerupSound();
              engine.multiplier = Math.min(engine.multiplier + 1, 4);
            } else {
              playCoinSound();
            }
            spawnParticles(item.x, item.y, item.color, 14);
            const pts = item.score * engine.multiplier;
            engine.score += pts;
            engine.streak += 1;
            setScore(engine.score);
            setStreak(engine.streak);
            setMultiplier(engine.multiplier);
          }
          engine.items.splice(i, 1);
          continue;
        }

        // Out of bounds
        if (item.y > canvas.height + 30) {
          engine.items.splice(i, 1);
        }
      }

      // Update particles
      for (let p = engine.particles.length - 1; p >= 0; p--) {
        const pt = engine.particles[p];
        pt.x += pt.vx;
        pt.y += pt.vy;
        pt.alpha -= pt.decay;
        if (pt.alpha <= 0) {
          engine.particles.splice(p, 1);
        }
      }

      // DRAW PHASE
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Starfield / Cyber Grid Background
      ctx.fillStyle = '#0a0d14';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw faint cyber grid
      ctx.strokeStyle = 'rgba(16, 185, 129, 0.08)';
      ctx.lineWidth = 1;
      const step = 32;
      for (let gx = 0; gx < canvas.width; gx += step) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, canvas.height);
        ctx.stroke();
      }
      for (let gy = 0; gy < canvas.height; gy += step) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(canvas.width, gy);
        ctx.stroke();
      }

      // Draw Player: Cyber Agent Core
      const p = engine.player;
      ctx.save();
      // Glow effect
      ctx.shadowColor = '#10b981';
      ctx.shadowBlur = 16;
      ctx.fillStyle = '#10b981';
      ctx.beginPath();
      ctx.roundRect(p.x, p.y, p.width, p.height, 10);
      ctx.fill();

      // Inner details
      ctx.fillStyle = '#09090b';
      ctx.beginPath();
      ctx.arc(p.x + p.width / 2, p.y + p.height / 2, 9, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#34d399';
      ctx.beginPath();
      ctx.arc(p.x + p.width / 2, p.y + p.height / 2, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Draw Items
      engine.items.forEach(item => {
        ctx.save();
        ctx.shadowColor = item.color;
        ctx.shadowBlur = 10;
        ctx.font = '22px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(item.symbol, item.x, item.y);
        ctx.restore();
      });

      // Draw Particles
      engine.particles.forEach(pt => {
        ctx.save();
        ctx.globalAlpha = Math.max(0, pt.alpha);
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      if (engine.gameLoopRunning) {
        engine.animFrame = requestAnimationFrame(loop);
      }
    };

    engine.animFrame = requestAnimationFrame(loop);

    return () => {
      if (engine.animFrame) cancelAnimationFrame(engine.animFrame);
    };
  }, [isArcadeOpen, gameState, highScore, triggerConfetti]);

  if (!isArcadeOpen) return null;

  return (
    <div className="arcade-modal-overlay">
      <div className="arcade-modal-container">
        {/* Top Control Bar */}
        <div className="arcade-top-bar">
          <div className="arcade-branding">
            <span className="arcade-dot"></span>
            <span className="arcade-title">AGENTIC RUNNER 2099</span>
            <span className="arcade-badge">TEO AI ARCADE</span>
          </div>

          <div className="arcade-actions">
            <button 
              className="arcade-btn-icon" 
              onClick={toggleSoundEffect}
              title={soundMuted ? 'Activar Sonido' : 'Mutear'}
            >
              {soundMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
            </button>
            <button 
              className="arcade-btn-icon" 
              onClick={closeArcade}
              title="Cerrar (Esc)"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* HUD Bar */}
        <div className="arcade-hud">
          <div className="hud-metric">
            <span className="hud-label">SCORE</span>
            <span className="hud-val score-val">{score}</span>
          </div>
          <div className="hud-metric">
            <span className="hud-label">MULTIPLIER</span>
            <span className="hud-val mult-val">x{multiplier}</span>
          </div>
          <div className="hud-metric">
            <span className="hud-label">SHIELDS</span>
            <span className="hud-val lives-val">
              {Array.from({ length: 3 }).map((_, i) => (
                <Shield 
                  key={i} 
                  size={16} 
                  className={i < lives ? 'shield-active' : 'shield-lost'} 
                />
              ))}
            </span>
          </div>
          <div className="hud-metric">
            <span className="hud-label">BEST</span>
            <span className="hud-val high-val">{highScore}</span>
          </div>
        </div>

        {/* Canvas Screen */}
        <div className="arcade-screen-wrap">
          <canvas 
            ref={canvasRef} 
            width={480} 
            height={520} 
            className="arcade-canvas"
          />

          {/* Menu Overlay */}
          {gameState === 'menu' && (
            <div className="arcade-screen-overlay">
              <div className="overlay-badge">ARCADE RETRO · MERCADO LIBRE AI</div>
              <h2 className="overlay-title">NEURAL VECTOR RUNNER</h2>
              <p className="overlay-desc">
                Conduce el Agente Autónomo. Atrapa <strong>Embeddings (💎)</strong>, <strong>Loops Agénticos (⚡)</strong>, <strong>TDD Checks (🛡️)</strong> y <strong>SDD Specs (📋)</strong>.
                ¡Esquiva las <strong>Alucinaciones (👾)</strong> y <strong>Memory Leaks (⚠️)</strong>!
              </p>
              <button className="arcade-start-btn" onClick={startGame}>
                <Play size={18} />
                <span>INICIAR SIMULACIÓN</span>
              </button>
              <div className="overlay-keys">
                <span>Controles: Teclas <strong>← / →</strong> o <strong>A / D</strong></span>
              </div>
            </div>
          )}

          {/* Game Over Overlay */}
          {gameState === 'gameover' && (
            <div className="arcade-screen-overlay">
              <div className="gameover-pill">SYSTEM CRITICAL</div>
              <h2 className="overlay-title text-red">LOOP TERMINADO</h2>
              <div className="gameover-score-box">
                <div>Score Final: <strong>{score}</strong></div>
                <div>Récord Máximo: <strong>{highScore}</strong></div>
              </div>
              <button className="arcade-start-btn restart-btn" onClick={startGame}>
                <RotateCcw size={18} />
                <span>REINTENTAR LOOP</span>
              </button>
            </div>
          )}
        </div>

        {/* Mobile touch controls */}
        <div className="arcade-touch-controls">
          <button 
            className="touch-btn"
            onMouseDown={() => { engineRef.current.keys.left = true; }}
            onMouseUp={() => { engineRef.current.keys.left = false; }}
            onTouchStart={() => { engineRef.current.keys.left = true; }}
            onTouchEnd={() => { engineRef.current.keys.left = false; }}
          >
            ◀ IZQUIERDA
          </button>
          <button 
            className="touch-btn"
            onMouseDown={() => { engineRef.current.keys.right = true; }}
            onMouseUp={() => { engineRef.current.keys.right = false; }}
            onTouchStart={() => { engineRef.current.keys.right = true; }}
            onTouchEnd={() => { engineRef.current.keys.right = false; }}
          >
            DERECHA ▶
          </button>
        </div>
      </div>
    </div>
  );
};

export default NeuralArcadeGame;
