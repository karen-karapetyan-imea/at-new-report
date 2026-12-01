import { useDeferredValue, ReactNode, useEffect, useState, useRef } from 'react';
import { Box } from '@mui/material';

import {
  sectionCascadeSx,
  SECTION_IN_CLASS,
  useMainInView,
  DURATION,
  cssEase,
  EASE,
} from '/src/common/motion';

// Height a section is assumed to have until it renders, so the scrollbar stays close to its real size.
const ESTIMATED_HEIGHT = 480;

// How far below its place a section starts before it slides up into view.
const REVEAL_DISTANCE = '64px';

const transition = ['opacity', 'transform']
  .map((property) => `${property} ${DURATION.reveal}s ${cssEase(EASE.out)}`)
  .join(', ');

const requestIdle = (task: () => void) => (window.requestIdleCallback ?? window.setTimeout)(task);

const idleTasks: (() => void)[] = [];

const runNextIdleTask = () => {
  idleTasks.shift()?.();

  if (idleTasks.length) {
    requestIdle(runNextIdleTask);
  }
};

/** Runs tasks one per idle period, so a page full of sections never blocks the browser for long. */
const scheduleIdleTask = (task: () => void) => {
  if (idleTasks.push(task) === 1) {
    requestIdle(runNextIdleTask);
  }
};

/**
 * Mounts a section in idle time, or earlier if it gets close to the viewport, and fades it in once
 * it is on screen. Mounting ahead keeps that work out of scrolling.
 * `content-visibility` then spares the browser from laying out and painting it while off screen.
 * It also clips like `overflow: hidden`, so the padding leaves room for the section's box-shadow
 * and the negative margin cancels that padding.
 * Once on screen it carries `SECTION_IN_CLASS`: that starts the cascade of the section's content
 * and anything inside that uses `inSectionSx`.
 */
export const ScrollReveal = ({ children }: { children: ReactNode }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isIdleMounted, setIsIdleMounted] = useState(false);
  const isNear = useMainInView(containerRef, '400px 0px');
  const isVisible = useMainInView(containerRef, '0px 0px -5% 0px');
  // Low priority, so mounting a heavy section yields to scrolling and to the reveal itself.
  const shouldMount = useDeferredValue(isNear || isIdleMounted);

  useEffect(() => {
    scheduleIdleTask(() => setIsIdleMounted(true));
  }, []);

  return (
    <Box
      sx={{
        ...sectionCascadeSx(),
        transform: isVisible ? 'none' : `translateY(${REVEAL_DISTANCE}) scale(0.97)`,
        '@media (prefers-reduced-motion: reduce)': { transform: 'none' },
        minHeight: shouldMount ? undefined : ESTIMATED_HEIGHT,
        containIntrinsicHeight: `auto ${ESTIMATED_HEIGHT}px`,
        opacity: isVisible ? 1 : 0,
        contentVisibility: 'auto',
        flexDirection: 'column',
        margin: '-12px',
        padding: '12px',
        display: 'flex',
        transition,
      }}
      className={isVisible ? SECTION_IN_CLASS : undefined}
      ref={containerRef}
    >
      {shouldMount && children}
    </Box>
  );
};
