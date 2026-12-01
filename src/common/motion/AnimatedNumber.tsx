import { useReducedMotion, useInView, animate } from 'motion/react';
import { useEffect, useState, useRef } from 'react';

import { DURATION, EASE } from './tokens';

import { formatNumber } from '/src/utils';

type Props = {
  format?: (value: number) => string;
  animateOnMount?: boolean;
  value: number;
};

/**
 * Counts to `value`: frames in between are rounded, and the last one shows `format(value)` exactly,
 * so decimals are never lost. Writes to the DOM directly, so a running count causes no React renders.
 * Waits until it is on screen, so a number further down the page is not counted unseen.
 */
export const AnimatedNumber = ({ format = formatNumber, animateOnMount = true, value }: Props) => {
  const isReducedMotion = useReducedMotion();
  const nodeRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(nodeRef, { once: true });
  const displayedRef = useRef(animateOnMount && !isReducedMotion ? 0 : value);
  const [initialText] = useState(() => format(displayedRef.current));

  useEffect(() => {
    const node = nodeRef.current;
    if (!node) {
      return;
    }

    if (isReducedMotion || !Number.isFinite(value) || displayedRef.current === value) {
      displayedRef.current = value;
      node.textContent = format(value);
      return;
    }

    if (!isInView) {
      return;
    }

    const controls = animate(displayedRef.current, value, {
      onUpdate: (latest) => {
        displayedRef.current = latest;
        node.textContent = format(Math.round(latest));
      },
      onComplete: () => {
        displayedRef.current = value;
        node.textContent = format(value);
      },
      duration: DURATION.number,
      ease: EASE.out,
    });

    return () => controls.stop();
  }, [value, isReducedMotion, isInView]);

  return (
    <span style={{ fontVariantNumeric: 'tabular-nums' }} ref={nodeRef}>
      {initialText}
    </span>
  );
};
