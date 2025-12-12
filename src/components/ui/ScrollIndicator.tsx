import React from 'react';
import { useScrollPosition } from '../../hooks/useScrollPosition';

const ScrollIndicator: React.FC = () => {
  const { scrollProgress } = useScrollPosition();

  return (
    <div className="fixed top-20 left-4 z-50 glass p-3 rounded-lg">
      <div className="text-xs text-dark-text-secondary mb-2">3D视角</div>
      <div className="w-32 h-1 bg-glass-border rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-primary transition-all duration-300"
          style={{ width: `${scrollProgress * 100}%` }}
        />
      </div>
      <div className="text-xs text-accent-purple mt-1">
        {Math.round(scrollProgress * 100)}%
      </div>
    </div>
  );
};

export default ScrollIndicator;