import React from 'react';
import { Github, Linkedin, Mail, Heart, ExternalLink } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Github, href: 'https://github.com/yourusername', label: 'GitHub' },
    { icon: Linkedin, href: 'https://linkedin.com/in/yourusername', label: 'LinkedIn' },
    { icon: Mail, href: 'mailto:your.email@example.com', label: 'Email' },
  ];

  return (
    <footer className="relative z-10 glass border-t border-glass-border">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* 左侧 - 个人信息 */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-gradient">YX</h3>
            <p className="text-dark-text-secondary text-sm leading-relaxed">
              全栈开发工程师，专注于创造优雅的数字体验。
              热衷于探索新技术，构建有影响力的产品。
            </p>
            <div className="flex items-center space-x-4">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg glass hover:bg-glass-border/20 transition-all group"
                  data-cursor-hover
                  data-cursor-text={link.label}
                >
                  <link.icon className="w-5 h-5 text-dark-text-secondary group-hover:text-accent-purple transition-colors" />
                </a>
              ))}
            </div>
          </div>

          {/* 中间 - 快速链接 */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-dark-text-primary">快速链接</h4>
            <ul className="space-y-2">
              <li>
                <a href="/about" className="text-dark-text-secondary hover:text-accent-purple transition-colors text-sm">
                  关于我
                </a>
              </li>
              <li>
                <a href="/projects" className="text-dark-text-secondary hover:text-accent-purple transition-colors text-sm">
                  项目展示
                </a>
              </li>
              <li>
                <a href="/blog" className="text-dark-text-secondary hover:text-accent-purple transition-colors text-sm">
                  技术博客
                </a>
              </li>
              <li>
                <a href="mailto:your.email@example.com" className="text-dark-text-secondary hover:text-accent-purple transition-colors text-sm">
                  联系方式
                </a>
              </li>
            </ul>
          </div>

          {/* 右侧 - 最新动态 */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-dark-text-primary">最新动态</h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 rounded-full bg-accent-purple mt-2 flex-shrink-0" />
                <div>
                  <p className="text-sm text-dark-text-primary">正在开发新的 AI 项目</p>
                  <p className="text-xs text-dark-text-secondary">2024年12月</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 rounded-full bg-accent-blue mt-2 flex-shrink-0" />
                <div>
                  <p className="text-sm text-dark-text-primary">发布了3篇技术博客</p>
                  <p className="text-xs text-dark-text-secondary">2024年11月</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 底部版权信息 */}
        <div className="mt-12 pt-8 border-t border-glass-border">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-dark-text-secondary">
              © {currentYear} YX. All rights reserved.
            </p>
            <div className="flex items-center space-x-4 text-sm text-dark-text-secondary">
              <span>
                Made with <Heart className="inline w-4 h-4 text-red-500 mx-1" /> using
              </span>
              <a
                href="https://react.dev"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent-purple transition-colors flex items-center space-x-1"
              >
                <span>React</span>
                <ExternalLink className="w-3 h-3" />
              </a>
              <span>&</span>
              <a
                href="https://tailwindcss.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent-purple transition-colors flex items-center space-x-1"
              >
                <span>Tailwind CSS</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;