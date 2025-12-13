import React, { useState, useRef, useEffect } from 'react';
import { Music } from 'lucide-react';

const BackgroundMusic: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      // 设置音量为0（静音）开始播放，以绕过浏览器限制
      audio.volume = 0;

      // 尝试静音播放
      const playSilent = () => {
        audio.play().then(() => {
          setIsPlaying(true);
          console.log('音频开始静音播放');
        }).catch(() => {
          setIsPlaying(false);
          console.log('无法静音播放');
        });
      };

      playSilent();
    }

    // 首次点击事件处理 - 恢复音量
    const handleFirstInteraction = () => {
      if (!hasInteracted && audio && isPlaying) {
        setHasInteracted(true);
        // 恢复音量到30%
        audio.volume = 0.3;
        console.log('点击后恢复音量');
        // 移除全局点击监听器
        document.removeEventListener('click', handleFirstInteraction);
      } else if (!hasInteracted && audio && !isPlaying) {
        setHasInteracted(true);
        // 如果静音播放失败，尝试正常播放
        audio.volume = 0.3;
        audio.play().then(() => {
          setIsPlaying(true);
          console.log('用户点击后正常播放');
        }).catch(() => {
          setIsPlaying(false);
        });
        // 移除全局点击监听器
        document.removeEventListener('click', handleFirstInteraction);
      }
    };

    // 监听滚动事件（用于显示播放器）
    const handleScrollVisibility = () => {
      const scrollY = window.scrollY;
      // 只要离开首屏（超过100px）就显示按钮
      setIsVisible(scrollY > 100);
    };

    // 添加全局点击事件监听
    document.addEventListener('click', handleFirstInteraction);
    window.addEventListener('scroll', handleScrollVisibility, { passive: true });
    handleScrollVisibility(); // 初始检查

    return () => {
      document.removeEventListener('click', handleFirstInteraction);
      window.removeEventListener('scroll', handleScrollVisibility);
    };
  }, []);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (audio) {
      setIsTransitioning(true);

      // 音符旋转动画后切换状态
      setTimeout(() => {
        if (isPlaying) {
          audio.pause();
          setIsPlaying(false);
        } else {
          // 确保音量设置正确
          audio.volume = 0.3;
          audio.play();
          setIsPlaying(true);
          // 确保标记为已交互
          setHasInteracted(true);
        }
        setIsTransitioning(false);
      }, 600);
    }
  };

  return (
    <>
      {/* 音频元素 */}
      <audio
        ref={audioRef}
        loop
        preload="auto"
      >
        {/* 宇宙主题音乐 - 空灵梦幻 */}
        <source src="https://www.bensound.com/bensound-music/bensound-dreams.mp3" type="audio/mpeg" />
        {/* 备用音频链接 */}
        <source src="https://cdn.pixabay.com/download/audio/2022/02/16/audio_f2c439312a.mp3" type="audio/mpeg" />
        {/* 免费音乐资源 */}
        <source src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" type="audio/mpeg" />
      </audio>

      {/* 音乐播放器 */}
      <div
        className={`fixed bottom-6 z-50 transition-all duration-500 ease-out ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
        } md:left-6 left-0`}
      >
        <button
          onClick={togglePlay}
          className="group relative flex items-center justify-center w-12 h-12 md:w-auto md:justify-start md:px-4 md:py-3 py-2.5 rounded-2xl bg-gradient-to-r from-violet-500/20 to-purple-500/20 backdrop-blur-md border border-violet-400/20 hover:border-violet-400/40 hover:from-violet-500/30 hover:to-purple-500/30 transition-all duration-500 shadow-lg hover:shadow-xl md:translate-x-0 translate-x-1"
          aria-label={isPlaying ? "暂停音乐" : "播放音乐"}
        >
          {/* 音乐图标 */}
          <div className={`flex-shrink-0 relative ${
            isTransitioning || isPlaying ? '' : 'md:mx-auto'
          }`} style={{
            animationDuration: isTransitioning ? '0.6s' : undefined
          }}>
            <div className={`${
              isTransitioning ? 'animate-spin' : isPlaying ? 'animate-spin-slow' : ''
            }`}>
              <Music className={`w-5 h-5 transition-all duration-300 ${
                isPlaying ? 'text-violet-300 drop-shadow-glow' : 'text-gray-400'
              }`} />
            </div>
          </div>

          {/* 音波显示 - 移动端隐藏，PC端始终显示 */}
          <div className="hidden md:flex items-center gap-0.5 transition-all duration-500 ml-3">
            <span className={`inline-block w-1 h-2 bg-gradient-to-t from-violet-400 to-purple-400 rounded-full transition-all duration-500 ${
              isPlaying ? 'animate-pulse opacity-100' : 'opacity-30'
            }`} style={{ animationDelay: isPlaying ? '0ms' : 'none' }}></span>
            <span className={`inline-block w-1 h-2.5 bg-gradient-to-t from-violet-400 to-purple-400 rounded-full transition-all duration-500 ${
              isPlaying ? 'animate-pulse opacity-100' : 'opacity-30'
            }`} style={{ animationDelay: isPlaying ? '100ms' : 'none' }}></span>
            <span className={`inline-block w-1 h-3 bg-gradient-to-t from-violet-400 to-purple-400 rounded-full transition-all duration-500 ${
              isPlaying ? 'animate-pulse opacity-100' : 'opacity-30'
            }`} style={{ animationDelay: isPlaying ? '200ms' : 'none' }}></span>
            <span className={`inline-block w-1 h-1.5 bg-gradient-to-t from-violet-400 to-purple-400 rounded-full transition-all duration-500 ${
              isPlaying ? 'animate-pulse opacity-100' : 'opacity-30'
            }`} style={{ animationDelay: isPlaying ? '300ms' : 'none' }}></span>
          </div>
        </button>

        {/* 悬浮提示 - 移动端隐藏 */}
        <div className="absolute bottom-full left-0 mb-2 px-3 py-1.5 text-xs text-gray-200 bg-gray-900/95 backdrop-blur-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none border border-gray-700/50 md:block hidden">
          <div className="flex items-center gap-1.5">
            <Music className="w-3 h-3 text-violet-400" />
            <span>{isPlaying ? '暂停背景音乐' : '播放背景音乐'}</span>
          </div>
        </div>
      </div>
    </>
  );
};

export default BackgroundMusic;