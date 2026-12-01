import { ReactNode, Ref } from 'react';
import { motion } from 'motion/react';

import { gridItemVariants } from './variants';

type Props = {
  ref?: Ref<HTMLDivElement>;
  children: ReactNode;
  index: number;
};

/**
 * Gallery cell: staggers in, fades out on removal, and slides into a freed slot.
 * Use inside `<AnimatePresence mode="popLayout">`. It wraps the card so Motion's inline
 * transform never collides with the card's own hover transform.
 */
export const AnimatedGridItem = ({ children, index, ref }: Props) => {
  return (
    <motion.div
      style={{ height: '100%', minWidth: 0 }}
      variants={gridItemVariants}
      layout="position"
      animate="visible"
      initial="hidden"
      custom={index}
      exit="exit"
      ref={ref}
    >
      {children}
    </motion.div>
  );
};
