import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowDown, Download, Play, Sparkles } from 'lucide-react';
import TypewriterText from '../ui/TypewriterText';

const HeroSection: React.FC = () => {
  const mouseRef = useRef({ x: 0, y: 0 });
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId: number;
    let mouseTimer: number;

    const handleMouseMove = (e: MouseEvent) => {
      if (mouseTimer) return;
      mouseTimer = window.setTimeout(() => {
        mouseRef.current = { x: e.clientX, y: e.clientY };

        // 使用 requestAnimationFrame 优化背景更新
        if (rafId) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(() => {
          if (bgRef.current) {
            bgRef.current.style.background = `radial-gradient(circle at ${e.clientX}px ${e.clientY}px, rgba(139, 92, 246, 0.15) 0%, transparent 50%)`;
          }
        });

        mouseTimer = 0;
      }, 16); // 60fps
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (rafId) cancelAnimationFrame(rafId);
      if (mouseTimer) clearTimeout(mouseTimer);
    };
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* 动态背景层 */}
      <div
        ref={bgRef}
        className="absolute inset-0 opacity-50 will-change-background"
      />

      {/* 3D 卡片效果 */}
      <motion.div
        className="relative z-10 text-center max-w-5xl mx-auto px-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        {/* 欢迎文字 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-6"
        >
          <span className="inline-block px-4 py-2 rounded-full glass text-sm font-medium text-dark-text-secondary">
            <Sparkles className="inline w-4 h-4 mr-2 text-accent-purple" />
            欢迎来到我的数字世界
          </span>
        </motion.div>

        {/* 主标题 */}
        <motion.h1
          className="text-5xl md:text-7xl font-bold mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <span className="block text-gradient">Hi, 我是 YX</span>
          <span className="block text-dark-text-primary">
            <TypewriterText
              words={[
                "全栈开发工程师",
                "AI 应用开发者",
                "创意技术专家",
                "数字产品设计师"
              ]}
              className="text-4xl md:text-6xl"
            />
          </span>
        </motion.h1>

        {/* 副标题 */}
        <motion.p
          className="text-lg md:text-xl text-dark-text-secondary mb-10 max-w-3xl mx-auto leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          专注于创造卓越的数字体验，将创意与技术完美融合。
          从优雅的用户界面到强大的后端架构，让每一个像素都充满意义。
        </motion.p>

        {/* CTA 按钮组 */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Link
            to="/projects"
            className="btn-primary group"
            data-cursor-hover
            data-cursor-text="查看作品"
          >
            <Play className="inline w-5 h-5 mr-2 group-hover:rotate-12 transition-transform" />
            查看我的作品
          </Link>

          <a
            href="/resume.pdf"
            download
            className="btn-secondary group"
            data-cursor-hover
            data-cursor-text="下载简历"
          >
            <Download className="inline w-5 h-5 mr-2 group-hover:translate-y-1 transition-transform" />
            下载简历
          </a>
        </motion.div>

        {/* 滚动指示器 */}
        <motion.div
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center text-dark-text-secondary"
          >
            <span className="text-sm mb-2">向下滚动</span>
            <ArrowDown className="w-5 h-5" />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* 装饰性几何图形 */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-accent-purple/10 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float" />
      <div className="absolute top-40 right-10 w-72 h-72 bg-accent-blue/10 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float" style={{ animationDelay: '2s' }} />
      <div className="absolute bottom-20 left-1/3 w-72 h-72 bg-accent-pink/10 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float" style={{ animationDelay: '4s' }} />
    </section>
  );
};

export default HeroSection;