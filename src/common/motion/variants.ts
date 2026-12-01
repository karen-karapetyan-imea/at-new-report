import { Variants } from 'motion/react';

import { staggerDelay, DURATION, EASE } from './tokens';

export const gridItemVariants: Variants = {
  visible: (index: number) => ({
    transition: { delay: staggerDelay(index), duration: DURATION.card, ease: EASE.out },
    opacity: 1,
    scale: 1,
    y: 0,
  }),
  exit: {
    transition: { duration: DURATION.exit, ease: EASE.in },
    scale: 0.96,
    opacity: 0,
  },
  hidden: { opacity: 0, y: 12 },
};
