import { useState, useEffect } from 'react';

export const useThreeScene = () => {
  const [isThreeEnabled, setIsThreeEnabled] = useState(false);

  useEffect(() => {
    // 用户设置
    const userPreference = localStorage.getItem('three-scene-enabled');

    if (userPreference === 'false') {
      setIsThreeEnabled(false);
    } else if (userPreference === 'true') {
      setIsThreeEnabled(true);
    } else {
      // 临时：默认启用3D场景用于测试
      setIsThreeEnabled(true);
    }
  }, []);

  const toggleThreeScene = () => {
    const newState = !isThreeEnabled;
    setIsThreeEnabled(newState);
    localStorage.setItem('three-scene-enabled', newState.toString());
  };

  return { isThreeEnabled, toggleThreeScene };
};