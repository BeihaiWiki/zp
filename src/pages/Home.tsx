import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowDown, Download, Sparkles, Code, Zap, Palette } from 'lucide-react';
import TypewriterText from '../components/ui/TypewriterText';
import HeroSection from '../components/sections/HeroSection';
import AboutSection from '../components/sections/AboutSection';
import SkillsSection from '../components/sections/SkillsSection';
import ProjectsPreview from '../components/sections/ProjectsPreview';
import BlogPreview from '../components/sections/BlogPreview';
import ContactSection from '../components/sections/ContactSection';

const Home: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <HeroSection />

      {/* Features Section - 简介卡片 */}
      <section className="py-20 relative">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="text-gradient">创造与创新的完美融合</span>
            </h2>
            <p className="text-dark-text-secondary max-w-2xl mx-auto">
              将创意转化为优雅的代码，用技术构建数字世界的无限可能
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Code,
                title: '全栈开发',
                description: '精通前端与后端技术栈，构建高性能、可扩展的Web应用',
                gradient: 'from-purple-500 to-pink-500',
              },
              {
                icon: Zap,
                title: 'AI集成',
                description: '将人工智能技术融入产品，创造智能化的用户体验',
                gradient: 'from-blue-500 to-purple-500',
              },
              {
                icon: Palette,
                title: '用户体验',
                description: '注重细节设计，打造流畅、直观、令人愉悦的界面',
                gradient: 'from-pink-500 to-orange-500',
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="magnetic-border group"
              >
                <div className="p-8 h-full">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${feature.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <feature.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-dark-text-primary mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-dark-text-secondary">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <AboutSection />

      {/* Skills Section */}
      <SkillsSection />

      {/* Projects Preview */}
      <ProjectsPreview />

      {/* Blog Preview */}
      <BlogPreview />

      {/* Contact CTA */}
      <ContactSection />

      {/* 额外的内容区以增加滚动空间 */}
      <section className="py-20 relative">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="text-gradient">探索更多可能性</span>
            </h2>
            <p className="text-dark-text-secondary max-w-2xl mx-auto">
              持续学习，不断创新，追求卓越
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { value: '50+', label: '完成项目', icon: '✨' },
              { value: '100K+', label: '代码行数', icon: '💻' },
              { value: '20+', label: '技术栈', icon: '🚀' },
              { value: '∞', label: '创意', icon: '🌟' },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center p-6 rounded-2xl glass"
              >
                <div className="text-4xl mb-2">{stat.icon}</div>
                <div className="text-3xl font-bold text-gradient mb-1">{stat.value}</div>
                <div className="text-dark-text-secondary">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 增加更多空间以展示3D滚动效果 */}
      <section className="py-40 relative">
        <div className="container mx-auto px-6">
          <div className="text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-8">
              <span className="text-gradient">继续滚动，体验3D视角变化</span>
            </h2>
            <div className="max-w-4xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="p-6 rounded-2xl glass h-full">
                  <h3 className="text-xl font-semibold mb-3">创新思维</h3>
                  <p className="text-dark-text-secondary">
                    跳出传统框架，用全新的视角解决问题
                  </p>
                </div>
                <div className="p-6 rounded-2xl glass h-full">
                  <h3 className="text-xl font-semibold mb-3">技术深度</h3>
                  <p className="text-dark-text-secondary">
                    深入理解底层原理，构建稳定可靠的系统
                  </p>
                </div>
                <div className="p-6 rounded-2xl glass h-full">
                  <h3 className="text-xl font-semibold mb-3">持续进化</h3>
                  <p className="text-dark-text-secondary">
                    保持学习热情，跟上技术发展的步伐
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;