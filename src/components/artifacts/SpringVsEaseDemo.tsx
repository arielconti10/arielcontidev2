import React, { useState, useRef, useEffect } from 'react';
import { motion, useSpring } from 'motion/react';

export function SpringVsEaseDemo() {
  const [position, setPosition] = useState(0);
  const [stiffness, setStiffness] = useState(300);
  const [damping, setDamping] = useState(30);
  const containerRef = useRef<HTMLDivElement>(null);

  const springPos = useSpring(position, { stiffness, damping });

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    // Keep dot within bounds (dot is 24px wide, so max x is width - 24)
    const boundedX = Math.max(12, Math.min(x, rect.width - 12));
    setPosition(boundedX - 12); // Center dot on click
  };

  // Initialize position to center on mount
  useEffect(() => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      setPosition(rect.width / 2 - 12);
      springPos.set(String(rect.width / 2 - 12));
    }
  }, [springPos]);

  return (
    <div className="flex flex-col items-center gap-10 w-full max-w-[400px]">
      <div 
        ref={containerRef}
        className="w-full h-32 relative cursor-pointer group"
        onClick={handleClick}
        aria-label="Click track to move dots"
      >
        {/* Tracks */}
        <div className="absolute top-8 left-0 right-0 h-px bg-[#E5E5E5] dark:bg-[#262626]" />
        <div className="absolute top-24 left-0 right-0 h-px bg-[#E5E5E5] dark:bg-[#262626]" />
        
        {/* Labels */}
        <div className="absolute top-4 left-0 text-[11px] font-mono text-[#737373] dark:text-[#888888] uppercase tracking-widest">Ease</div>
        <div className="absolute top-20 left-0 text-[11px] font-mono text-[#737373] dark:text-[#888888] uppercase tracking-widest">Spring</div>

        {/* Dots */}
        <div 
          className="absolute top-5 w-6 h-6 rounded-full bg-[#171717] dark:bg-[#EDEDED] shadow-sm transition-transform duration-400 ease-in-out"
          style={{ transform: `translateX(${position}px)` }}
        />
        <motion.div 
          className="absolute top-21 w-6 h-6 rounded-full bg-[#171717] dark:bg-[#EDEDED] shadow-sm"
          style={{ x: springPos }}
        />
        
        {/* Click indicator */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none flex items-center justify-center">
          <p className="text-[12px] text-[#737373] dark:text-[#888888] bg-[#F5F5F3]/80 dark:bg-[#141414]/80 px-2 py-1 rounded backdrop-blur-sm">Click anywhere</p>
        </div>
      </div>

      <div className="flex flex-col gap-4 w-full px-4">
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between w-full text-[12px] font-mono text-[#737373] dark:text-[#888888]">
            <span>stiffness</span>
            <span className="text-[#171717] dark:text-[#EDEDED]">{stiffness}</span>
          </div>
          <input 
            type="range" 
            min="50" 
            max="1000" 
            value={stiffness} 
            onChange={(e) => setStiffness(parseInt(e.target.value))}
            className="w-full h-1 bg-[#E5E5E5] dark:bg-[#262626] rounded-full appearance-none outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#171717]/20 dark:focus-visible:ring-[#EDEDED]/20 dark:focus-visible:ring-offset-[#141414] cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:bg-[#171717] dark:[&::-webkit-slider-thumb]:bg-[#EDEDED] [&::-webkit-slider-thumb]:rounded-full"
            aria-label="Adjust spring stiffness"
          />
        </div>
        
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between w-full text-[12px] font-mono text-[#737373] dark:text-[#888888]">
            <span>damping</span>
            <span className="text-[#171717] dark:text-[#EDEDED]">{damping}</span>
          </div>
          <input 
            type="range" 
            min="5" 
            max="100" 
            value={damping} 
            onChange={(e) => setDamping(parseInt(e.target.value))}
            className="w-full h-1 bg-[#E5E5E5] dark:bg-[#262626] rounded-full appearance-none outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#171717]/20 dark:focus-visible:ring-[#EDEDED]/20 dark:focus-visible:ring-offset-[#141414] cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:bg-[#171717] dark:[&::-webkit-slider-thumb]:bg-[#EDEDED] [&::-webkit-slider-thumb]:rounded-full"
            aria-label="Adjust spring damping"
          />
        </div>
      </div>
    </div>
  );
}
