import { useEffect, useRef, useState, ReactNode } from 'react';
import { motion, useInView } from 'motion/react';

interface ArtifactProps {
  children: ReactNode;
  caption?: string;
  ariaLabel: string;
}

export function Artifact({ children, caption, ariaLabel }: ArtifactProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const [isHovered, setIsHovered] = useState(false);
  const [isActive, setIsActive] = useState(false);

  // Handle reduced motion
  const prefersReducedMotion = typeof window !== 'undefined' 
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches 
    : false;

  return (
    <div className="flex flex-col gap-3 my-12 w-full">
      <motion.div
        ref={ref}
        initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
        animate={isInView || prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`
          relative w-full min-h-[240px] rounded-xl p-6 md:p-8 flex flex-col items-center justify-center
          bg-[#F5F5F3] dark:bg-[#141414] transition-[box-shadow,border-color] duration-300
          ${isHovered ? 'shadow-[0_2px_8px_rgba(0,0,0,0.04)] dark:shadow-[0_2px_8px_rgba(255,255,255,0.02)]' : ''}
          ${isActive ? 'border-[#171717]/12 dark:border-[#EDEDED]/12' : 'border-[#171717]/[0.06] dark:border-[#EDEDED]/[0.06]'}
          border border-solid
        `}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => {
          setIsHovered(false);
          setIsActive(false);
        }}
        onMouseDown={() => setIsActive(true)}
        onMouseUp={() => setIsActive(false)}
        onTouchStart={() => setIsActive(true)}
        onTouchEnd={() => setIsActive(false)}
        aria-label={ariaLabel}
        role="region"
      >
        {/* Only render children when in view or if reduced motion is preferred */}
        {(isInView || prefersReducedMotion) && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: prefersReducedMotion ? 0 : 0.3 }}
            className="w-full h-full flex items-center justify-center"
          >
            {children}
          </motion.div>
        )}
      </motion.div>
      
      {caption && (
        <p className="text-[13px] text-[#737373] dark:text-[#888888] text-center max-w-[50ch] mx-auto">
          {caption}
        </p>
      )}
    </div>
  );
}
