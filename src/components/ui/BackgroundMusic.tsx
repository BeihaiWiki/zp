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

    // 音频播放结束事件监听
    const handleEnded = () => {
      // 音频播放结束，因为是循环播放，这个事件通常不会触发
      console.log('音频播放结束');
    };

    // 首次点击事件处理 - 播放音频
    const handleFirstInteraction = () => {
      if (!hasInteracted && audio) {
        setHasInteracted(true);
        // 使用重试机制尝试播放
        attemptPlay(audio, 2);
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

    if (audio) {
      // 设置音量为30%
      audio.volume = 0.3;
      // 添加音频事件监听
      audio.addEventListener('ended', handleEnded);
    }

    // 添加全局点击事件监听
    document.addEventListener('click', handleFirstInteraction);
    window.addEventListener('scroll', handleScrollVisibility, { passive: true });
    handleScrollVisibility(); // 初始检查

    return () => {
      document.removeEventListener('click', handleFirstInteraction);
      window.removeEventListener('scroll', handleScrollVisibility);
      if (audio) {
        audio.removeEventListener('ended', handleEnded);
      }
    };
  }, []);

  // 尝试播放音频的辅助函数
  const attemptPlay = (audio: HTMLAudioElement, retries = 2) => {
    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsPlaying(true);
          setHasInteracted(true);
          console.log('播放成功');
        })
        .catch((error) => {
          console.error(`播放失败 (剩余重试次数: ${retries}):`, error);

          if (retries > 0) {
            // 如果有重试机会，先加载再重试
            audio.currentTime = 0;
            setTimeout(() => {
              attemptPlay(audio, retries - 1);
            }, 500);
          } else {
            setIsPlaying(false);
            // 最后一次重试失败，尝试重新加载音频
            audio.load();
          }
        });
    }
  };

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
          // 确保音频已准备就绪
          audio.currentTime = 0;
          // 尝试播放，最多重试2次
          attemptPlay(audio);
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