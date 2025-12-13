import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu, X, Github, Linkedin, Mail } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const location = useLocation();

  // 处理锚点点击，实现平滑滚动
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    // 如果是首页链接或者在首页上点击首页
    if (path === '/' && location.pathname === '/') {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
      // 关闭移动端菜单
      setIsMobileMenuOpen(false);
    } else if (path.startsWith('#')) {
      e.preventDefault();
      const element = document.querySelector(path);
      if (element) {
        element.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
        // 关闭移动端菜单
        setIsMobileMenuOpen(false);
      }
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Determine which section is currently in view
      const sections = ['about', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 100;

      // If we're at the top of the page, set active section to home
      if (window.scrollY < 50) {
        setActiveSection('home');
        return;
      }

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    // Initial check
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: '首页', path: '/', section: 'home' },
    { name: '关于', path: '#about', section: 'about' },
    { name: '项目', path: '#projects', section: 'projects' },
    { name: '联系', path: '#contact', section: 'contact' },
  ];

  const socialLinks = [
    { icon: Github, href: 'https://github.com/BeihaiWiki', label: 'GitHub' },
    { icon: Linkedin, href: 'https://linkedin.com/in/yourusername', label: 'LinkedIn' },
    { icon: Mail, href: 'mailto:blog@beihai.wiki', label: 'Email' },
  ];

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'glass backdrop-blur-lg border-b border-glass-border'
            : 'bg-transparent'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link
              to="/"
              className="text-2xl font-bold text-gradient"
              data-cursor-hover
              data-cursor-text="Home"
            >
              YYH
            </Link>

            {/* 占位元素，用于平衡导航项 */}
            <div className="hidden md:block w-20"></div>

            {/* Desktop Navigation */}
            <div className="hidden md:absolute md:left-1/2 md:transform md:-translate-x-1/2 md:flex md:items-center md:space-x-8">
              {navItems.map((item) => {
                const isActive = item.section === 'home'
                  ? (activeSection === 'home' && location.pathname === '/')
                  : activeSection === item.section;

                return (
                  <a
                    key={item.name}
                    href={item.path}
                    onClick={(e) => handleNavClick(e, item.path)}
                    className={`relative text-sm font-medium transition-colors hover:text-accent-purple ${
                      isActive ? 'text-accent-emerald' : 'text-dark-text-secondary'
                    }`}
                    data-cursor-hover
                    data-cursor-text={item.name}
                  >
                    {item.name}
                    {isActive && (
                      <motion.div
                        layoutId="nav-underline"
                        className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-primary"
                        initial={false}
                        transition={{ type: "spring", stiffness: 500, damping: 30 }}
                      />
                    )}
                  </a>
                );
              })}
            </div>

            {/* Social Links & Mobile Menu */}
            <div className="flex items-center space-x-4">
              {/* Desktop Social Links */}
              <div className="hidden lg:flex items-center space-x-3">
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg glass hover:bg-glass-border/20 transition-all"
                    data-cursor-hover
                    data-cursor-text={link.label}
                  >
                    <link.icon className="w-5 h-5 text-dark-text-secondary" />
                  </a>
                ))}
              </div>

              {/* Mobile Menu Toggle */}
              <button
                className="md:hidden p-2 rounded-lg glass hover:bg-glass-border/20"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                data-cursor-hover
                data-cursor-text="Menu"
              >
                {isMobileMenuOpen ? (
                  <X className="w-6 h-6 text-dark-text-primary" />
                ) : (
                  <Menu className="w-6 h-6 text-dark-text-primary" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <motion.div
          className="md:hidden glass backdrop-blur-lg border-t border-glass-border"
          initial={false}
          animate={isMobileMenuOpen ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
          transition={{ duration: 0.3 }}
          style={{ overflow: 'hidden' }}
        >
          <div className="px-6 py-4 space-y-3">
            {navItems.map((item) => {
                const isActive = item.section === 'home'
                  ? (activeSection === 'home' && location.pathname === '/')
                  : activeSection === item.section;

                return (
                  <a
                    key={item.name}
                    href={item.path}
                    onClick={(e) => handleNavClick(e, item.path)}
                    className={`block py-2 text-sm font-medium transition-colors hover:text-accent-emerald ${
                      isActive ? 'text-accent-emerald' : 'text-dark-text-secondary'
                    }`}
                  >
                    {item.name}
                  </a>
                );
              })}
            <div className="flex items-center space-x-3 pt-4">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg glass hover:bg-glass-border/20 transition-all"
                >
                  <link.icon className="w-5 h-5 text-dark-text-secondary" />
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.nav>

      {/* Placeholder for navbar height */}
      <div className="h-16" />
    </>
  );
};

export default Navbar;