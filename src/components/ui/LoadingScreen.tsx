import React, { useEffect, useState } from 'react';

const LoadingScreen: React.FC<{ isLoading: boolean }> = ({ isLoading }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!isLoading) {
      setProgress(100);
      return;
    }

    const timer = setTimeout(() => {
      const progressInterval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(progressInterval);
            return 100;
          }
          return prev + 10;
        });
      }, 50);
    }, 100);

    return () => {
      clearTimeout(timer);
    };
  }, [isLoading]);

  if (!isLoading) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black">
      <div className="relative animate-fade-in">
        {/* 土星加载动画 */}
        <div className="w-32 h-32 relative">
          {/* 土星本体 */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-amber-600 to-orange-700 shadow-2xl animate-pulse" />

          {/* 土星环 */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-48 h-16 border-4 border-amber-500/30 rounded-full animate-spin"
                 style={{ transform: 'rotateX(60deg)' }} />
            <div className="absolute w-40 h-12 border-4 border-amber-400/40 rounded-full animate-spin"
                 style={{ transform: 'rotateX(60deg)', animationDirection: 'reverse' }} />
          </div>

          {/* 星星粒子效果 */}
          <div className="absolute -inset-8">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 bg-amber-400 rounded-full animate-pulse"
                style={{
                  top: `${Math.random() * 100}%`,
                  left: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 2}s`,
                  animationDuration: `${2 + Math.random() * 2}s`
                }}
              />
            ))}
          </div>
        </div>

        {/* 加载文字 */}
        <div className="absolute -bottom-16 left-1/2 transform -translate-x-1/2">
          <p className="text-amber-400 text-sm font-medium tracking-wider animate-pulse">
            LOADING UNIVERSE...
          </p>
        </div>

        {/* 加载进度条 */}
        <div className="absolute -bottom-24 left-1/2 transform -translate-x-1/2">
          <div className="w-32 h-1 bg-gray-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-amber-500 to-orange-500 transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;