import React, { useEffect, useRef, useState } from 'react';
import { api } from '../../services/api';

export const DinoRunnerSection: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [score, setScore] = useState(0);
  const [hiScore, setHiScore] = useState(980);
  const scoreRef = useRef(0);
  const hiScoreRef = useRef(980);

  useEffect(() => {
    // Fetch initial high score from NestJS backend
    api.getHighScore()
      .then(res => {
        if (res && res.score) {
          setHiScore(res.score);
          hiScoreRef.current = res.score;
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let width = canvas.width;
    let height = canvas.height;
    const groundY = height - 28;

    function resizeCanvas() {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      if (rect.width > 0) {
        canvas.width = rect.width;
        width = canvas.width;
      }
    }

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    let speed = 6.2;
    let frame = 0;
    let isGameOver = false;

    const dino = {
      x: 80,
      y: groundY - 44,
      w: 40,
      h: 44,
      vy: 0,
      jumpPower: -10.8,
      gravity: 0.6,
      isGrounded: true,
      legState: 0
    };

    interface Obstacle {
      x: number;
      y: number;
      w: number;
      h: number;
      type: number;
    }

    let obstacles: Obstacle[] = [];
    let nextObstacleDistance = 300;

    const clouds = [
      { x: 300, y: 35, speed: 0.6 },
      { x: 750, y: 25, speed: 0.8 },
      { x: 1200, y: 45, speed: 0.5 }
    ];

    const groundBumps: { x: number; w: number }[] = [];
    for (let i = 0; i < 24; i++) {
      groundBumps.push({ x: Math.random() * width, w: 2 + Math.random() * 8 });
    }

    function jump() {
      if (isGameOver) {
        // Restart game
        isGameOver = false;
        scoreRef.current = 0;
        setScore(0);
        obstacles = [];
        speed = 6.2;
        dino.y = groundY - 44;
        dino.vy = 0;
        dino.isGrounded = true;
        return;
      }

      if (dino.isGrounded) {
        dino.vy = dino.jumpPower;
        dino.isGrounded = false;
      }
    }

    const handleCanvasClick = (e: MouseEvent | TouchEvent) => {
      e.preventDefault();
      jump();
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.key === ' ' || e.key === 'ArrowUp') {
        const activeTag = document.activeElement?.tagName.toLowerCase();
        if (activeTag === 'input' || activeTag === 'textarea') return;
        e.preventDefault();
        jump();
      }
    };

    canvas.addEventListener('click', handleCanvasClick);
    canvas.addEventListener('touchstart', handleCanvasClick, { passive: false });
    window.addEventListener('keydown', handleKeyDown);

    function gameLoop() {
      if (!ctx) return;
      frame++;
      ctx.clearRect(0, 0, width, height);

      // Check current theme colors
      const isDark = document.body.classList.contains('theme-dark');
      const groundColor = isDark ? '#444' : '#222';
      const dinoColor = isDark ? '#e0d8cc' : '#2b2b2b';
      const cloudColor = isDark ? '#333' : '#d8d4cd';
      const obsColor = isDark ? '#b85d38' : '#9e3d1c';

      // 1. Draw Clouds
      ctx.fillStyle = cloudColor;
      clouds.forEach(c => {
        c.x -= c.speed;
        if (c.x < -60) c.x = width + 50;

        ctx.beginPath();
        ctx.arc(c.x, c.y, 14, 0, Math.PI * 2);
        ctx.arc(c.x + 16, c.y - 6, 18, 0, Math.PI * 2);
        ctx.arc(c.x + 36, c.y, 14, 0, Math.PI * 2);
        ctx.fill();
      });

      // 2. Draw Ground Line & Bumps
      ctx.strokeStyle = groundColor;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, groundY);
      ctx.lineTo(width, groundY);
      ctx.stroke();

      ctx.fillStyle = groundColor;
      groundBumps.forEach(b => {
        b.x -= speed;
        if (b.x < -20) b.x = width + Math.random() * 50;
        ctx.fillRect(b.x, groundY + 4, b.w, 2);
      });

      if (!isGameOver) {
        // Dino physics
        dino.vy += dino.gravity;
        dino.y += dino.vy;

        if (dino.y >= groundY - dino.h) {
          dino.y = groundY - dino.h;
          dino.vy = 0;
          dino.isGrounded = true;
        }

        // Spawn obstacles
        nextObstacleDistance -= speed;
        if (nextObstacleDistance <= 0) {
          const type = Math.random() > 0.4 ? 1 : 2;
          obstacles.push({
            x: width + 20,
            y: groundY - (type === 1 ? 38 : 46),
            w: type === 1 ? 22 : 36,
            h: type === 1 ? 38 : 46,
            type
          });
          nextObstacleDistance = 280 + Math.random() * 260;
        }

        // Increment score
        if (frame % 4 === 0) {
          scoreRef.current += 1;
          setScore(scoreRef.current);
          if (scoreRef.current > hiScoreRef.current) {
            hiScoreRef.current = scoreRef.current;
            setHiScore(hiScoreRef.current);
          }
        }

        // Gradually increase speed
        if (frame % 400 === 0 && speed < 13) {
          speed += 0.4;
        }
      }

      // 3. Draw Dino
      ctx.fillStyle = dinoColor;
      // Head
      ctx.fillRect(dino.x + 18, dino.y, 22, 16);
      // Eye
      ctx.fillStyle = isDark ? '#1a1a1a' : '#faf6f0';
      ctx.fillRect(dino.x + 32, dino.y + 4, 3, 3);
      // Body
      ctx.fillStyle = dinoColor;
      ctx.fillRect(dino.x + 6, dino.y + 14, 26, 20);
      // Tail
      ctx.fillRect(dino.x, dino.y + 18, 8, 10);
      ctx.fillRect(dino.x + 2, dino.y + 14, 6, 6);
      // Legs
      if (dino.isGrounded && !isGameOver) {
        if (frame % 8 < 4) {
          ctx.fillRect(dino.x + 10, dino.y + 34, 4, 10);
          ctx.fillRect(dino.x + 24, dino.y + 34, 4, 6);
        } else {
          ctx.fillRect(dino.x + 10, dino.y + 34, 4, 6);
          ctx.fillRect(dino.x + 24, dino.y + 34, 4, 10);
        }
      } else {
        ctx.fillRect(dino.x + 10, dino.y + 34, 4, 8);
        ctx.fillRect(dino.x + 22, dino.y + 34, 4, 8);
      }

      // 4. Draw & Check Obstacles
      ctx.fillStyle = obsColor;
      for (let i = obstacles.length - 1; i >= 0; i--) {
        const obs = obstacles[i];
        if (!isGameOver) {
          obs.x -= speed;
        }

        // Draw Cactus / Obstacle
        ctx.fillRect(obs.x + obs.w * 0.35, obs.y, obs.w * 0.3, obs.h);
        ctx.fillRect(obs.x, obs.y + 8, obs.w * 0.35, obs.h * 0.4);
        ctx.fillRect(obs.x + obs.w * 0.65, obs.y + 14, obs.w * 0.35, obs.h * 0.4);

        // Collision check
        const hitPadding = 6;
        if (
          dino.x + hitPadding < obs.x + obs.w &&
          dino.x + dino.w - hitPadding > obs.x &&
          dino.y + hitPadding < obs.y + obs.h &&
          dino.y + dino.h > obs.y
        ) {
          if (!isGameOver) {
            isGameOver = true;
            // Submit high score to backend on game over!
            if (scoreRef.current > 50) {
              api.submitScore({
                playerName: 'Web Visitor',
                score: scoreRef.current
              }).catch(() => {});
            }
          }
        }

        if (obs.x < -60) {
          obstacles.splice(i, 1);
        }
      }

      // 5. Game Over Banner
      if (isGameOver) {
        ctx.fillStyle = isDark ? '#fff' : '#111';
        ctx.font = '700 16px "Space Grotesk", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('G A M E   O V E R', width / 2, height / 2 - 10);
        ctx.font = '500 12px "JetBrains Mono", monospace';
        ctx.fillText('PRESS SPACE OR TAP TO RESTART', width / 2, height / 2 + 16);
      }

      animationId = requestAnimationFrame(gameLoop);
    }

    animationId = requestAnimationFrame(gameLoop);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('keydown', handleKeyDown);
      canvas.removeEventListener('click', handleCanvasClick);
      canvas.removeEventListener('touchstart', handleCanvasClick);
    };
  }, []);

  return (
    <section className="dino-section" id="dino-runner" aria-label="Offline Chrome Dinosaur Runner">
      <div className="dino-header-bar">
        <div className="dino-status-wrap">
          <span className="dino-offline-badge">NO CONNECTION</span>
          <span className="dino-hint">TAP / PRESS SPACE TO JUMP</span>
        </div>
        <div className="dino-score-wrap">
          <span className="dino-hi-score">
            HI <span>{String(hiScore).padStart(5, '0')}</span>
          </span>
          <span className="dino-curr-score" id="dinoScore">
            {String(score).padStart(5, '0')}
          </span>
        </div>
      </div>

      <div className="dino-canvas-wrap">
        <canvas ref={canvasRef} id="dinoCanvas" width="1680" height="180" />
      </div>
    </section>
  );
};
