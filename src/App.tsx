import React, { useMemo, useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import Projects from './pages/Projects';
import Blog from './pages/Blog';
import About from './pages/About';
import ThreeScene from './components/ui/ThreeScene';
import ScrollIndicator from './components/ui/ScrollIndicator';
import LoadingScreen from './components/ui/LoadingScreen';
import './styles/globals.css';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // 页面加载完成后隐藏加载屏幕
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  // 缓存路由配置，避免每次渲染重新创建
  const routes = useMemo(() => (
    <>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="/blog" element={<Blog />} />
    </>
  ), []);

  return (
    <Router>
      <div className="relative min-h-screen bg-dark-bg overflow-x-hidden">
        {/* 3D背景 - 始终存在 */}
        <ThreeScene />

        {/* 加载屏幕 */}
        {isLoading && <LoadingScreen isLoading={isLoading} />}

        {/* 调试信息 - 滚动指示器 */}
        <ScrollIndicator />

        {/* 导航栏 */}
        <Navbar />

        {/* 主内容区 */}
        <main className={`relative z-10 ${!isLoading ? 'animate-fade-in' : 'opacity-0'}`}>
          <AnimatePresence mode="wait">
            <Routes>
              {routes}
            </Routes>
          </AnimatePresence>
        </main>

        {/* 页脚 */}
        <Footer />
      </div>
    </Router>
  );
};

export default App;