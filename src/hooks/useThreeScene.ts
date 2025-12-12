import { useState, useEffect } from 'react';

export const useThreeScene = () => {
  const [isThreeEnabled, setIsThreeEnabled] = useState(false);

  useEffect(() => {
    // 检测设备性能
    const checkDeviceCapability = () => {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');

      if (!gl) return false;

      // 检查WebGL版本和性能
      const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
      if (debugInfo) {
        const renderer = gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL);
        // 低端设备检测
        if (renderer.includes('Mali') && renderer.includes('400')) return false;
        if (renderer.includes('Adreno') && renderer.includes('3')) return false;
      }

      // 检查内存
      if ('deviceMemory' in navigator && (navigator as any).deviceMemory < 4) {
        return false;
      }

      // 检查CPU核心数
      if (navigator.hardwareConcurrency < 4) {
        return false;
      }

      return true;
    };

    // 用户设置
    const userPreference = localStorage.getItem('three-scene-enabled');

    if (userPreference === 'false') {
      setIsThreeEnabled(false);
    } else if (userPreference === 'true') {
      setIsThreeEnabled(true);
    } else {
      // 临时：默认启用3D场景用于测试
      // 注释掉自动检测，确保能看到效果
      setIsThreeEnabled(true);
      // setIsThreeEnabled(checkDeviceCapability());
    }
  }, []);

  const toggleThreeScene = () => {
    const newState = !isThreeEnabled;
    setIsThreeEnabled(newState);
    localStorage.setItem('three-scene-enabled', newState.toString());
  };

  return { isThreeEnabled, toggleThreeScene };
};