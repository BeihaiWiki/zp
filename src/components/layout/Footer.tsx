import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Github, Linkedin, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  const location = useLocation();

  // 处理项目展示点击
  const handleProjectsClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // 如果已经在首页，直接滚动到项目部分
    if (location.pathname === '/') {
      e.preventDefault();
      const element = document.getElementById('projects');
      if (element) {
        element.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    }
    // 如果在其他页面，Link 组件会自动跳转到 /#projects
    // 到达首页后，App 组件或 Navbar 中的滚动处理会处理锚点
  };

  const socialLinks = [
    { icon: Github, href: 'https://github.com/BeihaiWiki', label: 'GitHub' },
    { icon: Linkedin, href: 'https://linkedin.com/in/yourusername', label: 'LinkedIn' },
    { icon: Mail, href: 'mailto:blog@beihai.wiki', label: 'Email' },
  ];

  return (
    <footer className="relative z-10 glass border-t border-glass-border">
      <div className="container mx-auto px-6 py-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* 左侧 - 个人信息 */}
          <div className="space-y-3">
            <h3 className="text-2xl font-bold text-gradient">YYH</h3>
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
          <div className="space-y-3">
            <h4 className="text-lg font-semibold text-dark-text-primary">快速链接</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://blog.beihai.wiki/about/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-dark-text-secondary hover:text-accent-purple transition-colors text-sm"
                >
                  关于我
                </a>
              </li>
              <li>
                <Link
                  to="/#projects"
                  onClick={handleProjectsClick}
                  className="text-dark-text-secondary hover:text-accent-purple transition-colors text-sm"
                >
                  项目展示
                </Link>
              </li>
              <li>
                <a
                  href="https://blog.beihai.wiki"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-dark-text-secondary hover:text-accent-purple transition-colors text-sm"
                >
                  技术博客
                </a>
              </li>
              <li>
                <a href="mailto:blog@beihai.wiki" className="text-dark-text-secondary hover:text-accent-purple transition-colors text-sm">
                  联系方式
                </a>
              </li>
            </ul>
          </div>

          {/* 右侧 - 最新动态 */}
          <div className="space-y-3">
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

        {/* 版权信息 - 添加底部间距避免被音乐播放器遮挡 */}
        <div className="border-t border-glass-border mt-6 pt-4 pb-20 md:pb-4">
          <div className="text-center text-xs text-dark-text-secondary">
            <p>
              © 2025 YYH. 版权所有 | 使用 React & TypeScript 构建
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;