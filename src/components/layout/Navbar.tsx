import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu, X, Github, Linkedin, Mail } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  // 处理锚点点击，实现平滑滚动
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (path.startsWith('#')) {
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
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: '首页', path: '/' },
    { name: '关于', path: '#about' },
    { name: '项目', path: '#projects' },
    { name: '技能', path: '#skills' },
    { name: '联系', path: '#contact' },
  ];

  const socialLinks = [
    { icon: Github, href: 'https://github.com/yourusername', label: 'GitHub' },
    { icon: Linkedin, href: 'https://linkedin.com/in/yourusername', label: 'LinkedIn' },
    { icon: Mail, href: 'mailto:your.email@example.com', label: 'Email' },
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
              YX
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.path}
                  onClick={(e) => handleNavClick(e, item.path)}
                  className={`relative text-sm font-medium transition-colors hover:text-accent-purple ${
                    (location.pathname === item.path || (item.path.startsWith('#') && location.pathname === '/')) ? 'text-accent-purple' : 'text-dark-text-secondary'
                  }`}
                  data-cursor-hover
                  data-cursor-text={item.name}
                >
                  {item.name}
                  {(location.pathname === item.path || (item.path.startsWith('#') && location.pathname === '/')) && (
                    <motion.div
                      layoutId="nav-underline"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-primary"
                      initial={false}
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    />
                  )}
                </a>
              ))}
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
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.path}
                onClick={(e) => handleNavClick(e, item.path)}
                className={`block py-2 text-sm font-medium transition-colors hover:text-accent-purple ${
                  (location.pathname === item.path || (item.path.startsWith('#') && location.pathname === '/')) ? 'text-accent-purple' : 'text-dark-text-secondary'
                }`}
              >
                {item.name}
              </a>
            ))}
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