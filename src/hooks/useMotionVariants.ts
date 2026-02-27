import { useReducedMotion } from 'motion/react';
import type { Variants } from 'motion/react';
import { fadeUp as defaultFadeUp, staggerContainer as defaultStagger } from '../lib/animations';

const noOpFadeUp: Variants = {
  hidden: { opacity: 1, y: 0 },
  show: { opacity: 1, y: 0 },
};

const noOpStagger: Variants = {
  hidden: { opacity: 1 },
  show: { opacity: 1 },
};

export function useMotionVariants() {
  const prefersReduced = useReducedMotion();

  return {
    fadeUp: prefersReduced ? noOpFadeUp : defaultFadeUp,
    staggerContainer: prefersReduced ? noOpStagger : defaultStagger,
  };
}
