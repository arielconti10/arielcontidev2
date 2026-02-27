import { useState } from 'react';

export function TransitionWeightDemo() {
  const [hoveredDuration, setHoveredDuration] = useState<number | null>(null);

  const durations = [100, 200, 350];

  return (
    <div className="flex flex-col items-center gap-8 w-full">
      <div className="flex flex-row gap-4 sm:gap-8 items-center justify-center">
        {durations.map((duration) => (
          <button
            key={duration}
            className={`
              px-4 py-2 rounded-md font-medium text-[14px]
              bg-white dark:bg-[#0A0A0A] text-[#171717] dark:text-[#EDEDED]
              border border-[#E5E5E5] dark:border-[#262626]
              shadow-sm
              hover:bg-[#F5F5F3] dark:hover:bg-[#1A1A1A]
              focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#171717]/20 dark:focus-visible:ring-[#EDEDED]/20 dark:focus-visible:ring-offset-[#0A0A0A] outline-none
            `}
            style={{ transitionDuration: `${duration}ms`, transitionProperty: 'background-color, border-color, color, fill, stroke' }}
            onMouseEnter={() => setHoveredDuration(duration)}
            onMouseLeave={() => setHoveredDuration(null)}
            onFocus={() => setHoveredDuration(duration)}
            onBlur={() => setHoveredDuration(null)}
            aria-label={`Button with ${duration}ms transition`}
          >
            {duration}ms
          </button>
        ))}
      </div>

      <div className="h-6 flex items-center justify-center">
        <p className="text-[13px] font-mono text-[#737373] dark:text-[#888888] tabular-nums transition-opacity duration-200" style={{ opacity: hoveredDuration ? 1 : 0 }}>
          Current duration: <span className="text-[#171717] dark:text-[#EDEDED] font-medium">{hoveredDuration || 0}ms</span>
        </p>
      </div>
    </div>
  );
}
