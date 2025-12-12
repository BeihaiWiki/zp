import React, { useEffect, useRef, useCallback } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
}

const ParticleBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const particlesRef = useRef<Particle[]>([]);
  const animationIdRef = useRef<number>();
  const lastTimeRef = useRef<number>(0);

  const initParticles = useCallback((width: number, height: number) => {
    const particleCount = Math.min(50, Math.floor((width * height) / 15000));
    const particles: Particle[] = [];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        radius: Math.random() * 1.5 + 0.5,
      });
    }

    particlesRef.current = particles;
  }, []);

  const drawParticle = useCallback((ctx: CanvasRenderingContext2D, particle: Particle) => {
    ctx.beginPath();
    ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(139, 92, 246, 0.3)';
    ctx.fill();
  }, []);

  const drawConnections = useCallback((
    ctx: CanvasRenderingContext2D,
    particles: Particle[],
    width: number,
    height: number
  ) => {
    const maxDistance = 120;

    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < maxDistance) {
          const opacity = (1 - distance / maxDistance) * 0.2;
          ctx.strokeStyle = `rgba(139, 92, 246, ${opacity})`;
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
  }, []);

  const animate = useCallback((currentTime: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // 使用 requestAnimationFrame 的节流
    const deltaTime = currentTime - lastTimeRef.current;
    if (deltaTime < 16.67) { // 限制为 60fps
      animationIdRef.current = requestAnimationFrame(animate);
      return;
    }
    lastTimeRef.current = currentTime;

    // 清除画布 - 使用透明度创建拖尾效果
    ctx.fillStyle = 'rgba(15, 15, 35, 0.1)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const particles = particlesRef.current;
    const mouse = mouseRef.current;

    particles.forEach((particle) => {
      // 鼠标交互
      const dx = mouse.x - particle.x;
      const dy = mouse.y - particle.y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance < 100) {
        const force = (100 - distance) / 100;
        particle.vx -= (dx / distance) * force * 0.01;
        particle.vy -= (dy / distance) * force * 0.01;
      }

      // 应用速度
      particle.x += particle.vx;
      particle.y += particle.vy;

      // 速度衰减
      particle.vx *= 0.99;
      particle.vy *= 0.99;

      // 边界处理
      if (particle.x < particle.radius || particle.x > canvas.width - particle.radius) {
        particle.vx = -particle.vx * 0.9;
        particle.x = Math.max(particle.radius, Math.min(canvas.width - particle.radius, particle.x));
      }
      if (particle.y < particle.radius || particle.y > canvas.height - particle.radius) {
        particle.vy = -particle.vy * 0.9;
        particle.y = Math.max(particle.radius, Math.min(canvas.height - particle.radius, particle.y));
      }

      // 绘制粒子
      drawParticle(ctx, particle);
    });

    // 绘制连线（每4帧一次以提升性能）
    if (Math.floor(currentTime / 66.67) % 4 === 0) {
      drawConnections(ctx, particles, canvas.width, canvas.height);
    }

    animationIdRef.current = requestAnimationFrame(animate);
  }, [drawParticle, drawConnections]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // 设置canvas尺寸
    const resizeCanvas = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();

      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;

      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.scale(dpr, dpr);
      }

      canvas.style.width = rect.width + 'px';
      canvas.style.height = rect.height + 'px';

      initParticles(rect.width, rect.height);
    };

    // 初始设置
    resizeCanvas();

    // 使用 ResizeObserver 替代 resize 事件
    const resizeObserver = new ResizeObserver(resizeCanvas);
    resizeObserver.observe(canvas);

    // 鼠标移动事件 - 使用节流
    let mouseTimer: number;
    const handleMouseMove = (e: MouseEvent) => {
      if (mouseTimer) return;
      mouseTimer = window.setTimeout(() => {
        mouseRef.current = { x: e.clientX, y: e.clientY };
        mouseTimer = 0;
      }, 16);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // 开始动画
    animationIdRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      resizeObserver.disconnect();
      if (animationIdRef.current) {
        cancelAnimationFrame(animationIdRef.current);
      }
      if (mouseTimer) {
        clearTimeout(mouseTimer);
      }
    };
  }, [animate, initParticles]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{
        background: 'linear-gradient(to bottom, #0f0f23, #1a1a2e)',
        width: '100%',
        height: '100%'
      }}
    />
  );
};

export default React.memo(ParticleBackground);