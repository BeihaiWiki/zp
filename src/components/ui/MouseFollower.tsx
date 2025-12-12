import React, { useEffect, useRef, useState } from 'react';

const MouseFollower: React.FC = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [cursorText, setCursorText] = useState('');
  const positionRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number>();

  useEffect(() => {
    let mouseTimer: number;

    const updateMousePosition = (e: MouseEvent) => {
      if (mouseTimer) return;
      mouseTimer = window.setTimeout(() => {
        positionRef.current = { x: e.clientX, y: e.clientY };
        setPosition({ x: e.clientX, y: e.clientY });
        mouseTimer = 0;
      }, 8); // 约120fps
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('[data-cursor-hover]')) {
        setIsHovering(true);
        const text = target.getAttribute('data-cursor-text');
        if (text) setCursorText(text);
      } else {
        setIsHovering(false);
        setCursorText('');
      }
    };

    window.addEventListener('mousemove', updateMousePosition, { passive: true });
    window.addEventListener('mouseover', handleMouseOver, { passive: true });

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('mouseover', handleMouseOver);
      if (mouseTimer) {
        clearTimeout(mouseTimer);
      }
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  // 使用 CSS 变量来减少重复渲染
  return (
    <>
      {/* 磁性效果背景 - 使用 CSS 动画代替 JS */}
      <div
        className="fixed pointer-events-none z-0 w-96 h-96 opacity-10"
        style={{
          left: position.x,
          top: position.y,
          transform: 'translate(-50%, -50%)',
          background: 'radial-gradient(circle, rgba(139, 92, 246, 0.8) 0%, transparent 70%)',
          filter: 'blur(60px)',
          transition: 'opacity 0.3s ease'
        }}
      />

      {/* 主光标 */}
      <div
        className="fixed pointer-events-none z-50 mix-blend-difference will-change-transform"
        style={{
          left: position.x,
          top: position.y,
          transform: `translate(-50%, -50%) scale(${isHovering ? 2 : 1})`,
          transition: 'transform 0.2s cubic-bezier(0.23, 1, 0.320, 1)',
        }}
      >
        <div className="relative w-6 h-6">
          <div className="absolute inset-0 rounded-full bg-white opacity-50" />
          <div
            className="absolute inset-1 rounded-full bg-white transition-opacity duration-200"
            style={{ opacity: isHovering ? 1 : 0 }}
          />
        </div>
      </div>

      {/* 光标文字 */}
      {cursorText && (
        <div
          className="fixed pointer-events-none z-40 text-white text-sm font-medium px-3 py-1.5 rounded-lg glass will-change-transform"
          style={{
            left: position.x + 20,
            top: position.y - 30,
            transform: 'translateY(-10px)',
            opacity: 0,
            animation: 'fadeInUp 0.3s forwards'
          }}
        >
          {cursorText}
        </div>
      )}
    </>
  );
};

export default React.memo(MouseFollower);