import { useLayoutEffect, ReactNode, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { Box } from '@mui/material';

import { prefersReducedMotion, DURATION, cssEase, EASE } from './tokens';

import { NewColors } from '/src/globalStyles/colors';

/**
 * Plays an enter animation on route change. There is no exit phase, so navigation never waits.
 * It runs through the Web Animations API instead of a `key`, which would remount the page and
 * reset its state. Opacity only: a translate on this full-height wrapper would overflow `main`
 * and flash its scrollbar. A thin accent line also sweeps across the top of the screen; it is a
 * sibling of the page so that the page's fade does not dim it.
 */
export const PageTransition = ({ children }: { children: ReactNode }) => {
  const { pathname } = useLocation();
  const containerRef = useRef<HTMLDivElement>(null);
  const sweepRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) {
      return;
    }

    const pageAnimation = containerRef.current?.animate([{ opacity: 0 }, { opacity: 1 }], {
      duration: DURATION.page * 1000,
      easing: cssEase(EASE.out),
    });
    const sweepAnimation = sweepRef.current?.animate(
      [
        { transform: 'scaleX(0)', opacity: 1 },
        { transform: 'scaleX(1)', offset: 0.7, opacity: 1 },
        { transform: 'scaleX(1)', opacity: 0 },
      ],
      { duration: DURATION.reveal * 1000, easing: cssEase(EASE.out) },
    );

    return () => {
      pageAnimation?.cancel();
      sweepAnimation?.cancel();
    };
  }, [pathname]);

  return (
    <>
      <Box
        sx={{
          background: `linear-gradient(90deg, ${NewColors().primary}, ${NewColors().alternativeColor})`,
          transformOrigin: 'left center',
          pointerEvents: 'none',
          position: 'fixed',
          height: '2px',
          zIndex: 1201,
          opacity: 0,
          right: 0,
          left: 0,
          top: 0,
        }}
        ref={sweepRef}
      />
      <Box sx={{ height: '100%', width: '100%' }} ref={containerRef}>
        {children}
      </Box>
    </>
  );
};
