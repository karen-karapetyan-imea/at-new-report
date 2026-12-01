import { motion } from 'motion/react';

import styles from './app-drawer.module.scss';

import { DURATION, EASE } from '/src/common/motion/tokens';

/** One shared bar that slides between items, because every instance has the same `layoutId`. */
export const ActiveNavIndicator = () => (
  <motion.span
    transition={{ duration: DURATION.card, ease: EASE.out }}
    className={styles.activeIndicator}
    layoutId="drawer-active-item"
  />
);
