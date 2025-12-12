import { useEffect, useRef, useState } from 'react';

export const useScrollPosition = () => {
  const [scrollY, setScrollY] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const ticking = useRef(false);

  useEffect(() => {
    const updateScrollPosition = () => {
      const currentScrollY = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const currentProgress = maxScroll > 0 ? currentScrollY / maxScroll : 0;

      setScrollY(currentScrollY);
      setScrollProgress(currentProgress);

      console.log('Scroll updated:', {
        scrollY: currentScrollY,
        progress: currentProgress,
        maxScroll,
        documentHeight: document.documentElement.scrollHeight,
        windowHeight: window.innerHeight
      });

      ticking.current = false;
    };

    const handleScroll = () => {
      if (!ticking.current) {
        requestAnimationFrame(() => {
          updateScrollPosition();
        });
        ticking.current = true;
      }
    };

    // 立即更新一次
    updateScrollPosition();

    // 监听滚动
    window.addEventListener('scroll', handleScroll, { passive: true });

    // 监听窗口大小变化
    const handleResize = () => {
      updateScrollPosition();
    };
    window.addEventListener('resize', handleResize);

    // 监听内容变化
    const observer = new MutationObserver(() => {
      updateScrollPosition();
    });
    observer.observe(document.body, {
      childList: true,
      subtree: true
    });

    // 延迟再次检查，确保所有内容都已加载
    const timeoutId = setTimeout(() => {
      updateScrollPosition();
    }, 500);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      observer.disconnect();
      clearTimeout(timeoutId);
    };
  }, []);

  return { scrollY, scrollProgress };
};