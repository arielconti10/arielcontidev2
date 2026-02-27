import { useState } from 'react';

export function ConcentricRadiiDemo() {
  const [outerRadius, setOuterRadius] = useState(24);
  const [isConcentric, setIsConcentric] = useState(true);
  
  const padding = 12;
  const innerRadius = isConcentric ? Math.max(0, outerRadius - padding) : outerRadius;

  return (
    <div className="flex flex-col items-center gap-10 w-full max-w-[400px]">
      <div className="flex flex-col items-center gap-4 w-full">
        <div 
          className="w-48 h-48 bg-[#E5E5E5] dark:bg-[#262626] flex items-center justify-center transition-[border-radius] duration-300"
          style={{ borderRadius: `${outerRadius}px`, padding: `${padding}px` }}
        >
          <div 
            className="w-full h-full bg-[#171717] dark:bg-[#EDEDED] transition-[border-radius] duration-300"
            style={{ borderRadius: `${innerRadius}px` }}
          />
        </div>
      </div>

      <div className="flex flex-col gap-6 w-full px-4">
        <div className="flex items-center justify-between w-full text-[13px] font-medium text-[#737373] dark:text-[#888888]">
          <span>Outer Radius</span>
          <span className="font-mono tabular-nums text-[#171717] dark:text-[#EDEDED]">{outerRadius}px</span>
        </div>
        
        <input 
          type="range" 
          min="0" 
          max="32" 
          value={outerRadius} 
          onChange={(e) => setOuterRadius(parseInt(e.target.value))}
          className="w-full h-1 bg-[#E5E5E5] dark:bg-[#262626] rounded-full appearance-none outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#171717]/20 dark:focus-visible:ring-[#EDEDED]/20 dark:focus-visible:ring-offset-[#141414] cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:bg-[#171717] dark:[&::-webkit-slider-thumb]:bg-[#EDEDED] [&::-webkit-slider-thumb]:rounded-full"
          aria-label="Adjust outer border radius"
        />

        <div className="flex items-center justify-between w-full mt-2">
          <div className="flex bg-[#E5E5E5] dark:bg-[#262626] p-1 rounded-lg">
            <button
              onClick={() => setIsConcentric(false)}
              className={`px-3 py-1.5 text-[12px] font-medium rounded-md transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-[#171717]/20 dark:focus-visible:ring-[#EDEDED]/20 ${!isConcentric ? 'bg-white dark:bg-[#141414] text-[#171717] dark:text-[#EDEDED] shadow-sm' : 'text-[#737373] dark:text-[#888888] hover:text-[#171717] dark:hover:text-[#EDEDED]'}`}
            >
              Matching
            </button>
            <button
              onClick={() => setIsConcentric(true)}
              className={`px-3 py-1.5 text-[12px] font-medium rounded-md transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-[#171717]/20 dark:focus-visible:ring-[#EDEDED]/20 ${isConcentric ? 'bg-white dark:bg-[#141414] text-[#171717] dark:text-[#EDEDED] shadow-sm' : 'text-[#737373] dark:text-[#888888] hover:text-[#171717] dark:hover:text-[#EDEDED]'}`}
            >
              Concentric
            </button>
          </div>
          
          <div className="text-[12px] font-mono text-[#737373] dark:text-[#888888]">
            {isConcentric ? (
              <span>inner = {outerRadius} - {padding}</span>
            ) : (
              <span className="text-[#EF4444] dark:text-[#F87171]">inner = outer</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
