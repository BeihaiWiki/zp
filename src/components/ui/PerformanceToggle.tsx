import React from 'react';
import { Monitor, Cpu } from 'lucide-react';

interface PerformanceToggleProps {
  isThreeEnabled: boolean;
  onToggle: () => void;
}

const PerformanceToggle: React.FC<PerformanceToggleProps> = ({ isThreeEnabled, onToggle }) => {
  return (
    <div className="fixed bottom-4 right-4 z-30">
      <button
        onClick={onToggle}
        className="p-3 rounded-lg glass hover:bg-glass-border/20 transition-all group"
        data-cursor-hover
        data-cursor-text={isThreeEnabled ? "切换2D" : "切换3D"}
      >
        {isThreeEnabled ? (
          <Cpu className="w-5 h-5 text-accent-purple group-hover:rotate-12 transition-transform" />
        ) : (
          <Monitor className="w-5 h-5 text-dark-text-secondary group-hover:scale-110 transition-transform" />
        )}
      </button>
      <div className="absolute bottom-full right-0 mb-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
        <div className="text-xs text-dark-text-secondary whitespace-nowrap glass px-2 py-1 rounded">
          {isThreeEnabled ? '3D场景已启用' : '2D模式（省电）'}
        </div>
      </div>
    </div>
  );
};

export default PerformanceToggle;