import { useState } from 'react';
import { motion } from 'motion/react';

export function SpacingTokensDemo() {
  const [isSystematic, setIsSystematic] = useState(true);

  const arbitraryGaps = [17, 23, 9, 31, 14];
  const systematicGaps = [8, 16, 8, 24, 8];

  const currentGaps = isSystematic ? systematicGaps : arbitraryGaps;

  return (
    <div className="flex flex-col items-center gap-10 w-full max-w-[400px]">
      <div className="flex flex-col items-center w-full relative">
        {/* Rectangles */}
        <div className="flex flex-col items-center w-full">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div key={`rect-${i}`} className="w-full flex flex-col items-center">
              <div className="w-48 h-8 bg-[#171717] dark:bg-[#EDEDED] rounded-md shadow-sm" />
              {i < 5 && (
                <motion.div 
                  className="w-px bg-[#E5E5E5] dark:bg-[#262626] relative flex items-center justify-center"
                  animate={{ height: currentGaps[i] }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                  <motion.span 
                    className="absolute left-4 text-[11px] font-mono text-[#737373] dark:text-[#888888] tabular-nums"
                    key={`gap-${i}-${isSystematic}`}
                    initial={{ opacity: 0, x: -4 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    {currentGaps[i]}px
                  </motion.span>
                </motion.div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="flex bg-[#E5E5E5] dark:bg-[#262626] p-1 rounded-lg">
        <button
          onClick={() => setIsSystematic(false)}
          className={`px-4 py-2 text-[13px] font-medium rounded-md transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-[#171717]/20 dark:focus-visible:ring-[#EDEDED]/20 ${!isSystematic ? 'bg-white dark:bg-[#141414] text-[#171717] dark:text-[#EDEDED] shadow-sm' : 'text-[#737373] dark:text-[#888888] hover:text-[#171717] dark:hover:text-[#EDEDED]'}`}
        >
          Arbitrary
        </button>
        <button
          onClick={() => setIsSystematic(true)}
          className={`px-4 py-2 text-[13px] font-medium rounded-md transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-[#171717]/20 dark:focus-visible:ring-[#EDEDED]/20 ${isSystematic ? 'bg-white dark:bg-[#141414] text-[#171717] dark:text-[#EDEDED] shadow-sm' : 'text-[#737373] dark:text-[#888888] hover:text-[#171717] dark:hover:text-[#EDEDED]'}`}
        >
          Systematic
        </button>
      </div>
    </div>
  );
}
