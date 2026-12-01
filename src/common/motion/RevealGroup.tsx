import { BoxProps, Box } from '@mui/material';
import { useRef } from 'react';

import { useMainInView } from './useMainInView';
import { REVEALED_CLASS } from './sx';

/**
 * Layout box that marks itself once it scrolls into view. Its `revealItemSx` descendants then
 * stagger in, and `revealChildrenSx` in `sx` does the same for its direct children.
 */
export const RevealGroup = ({ children, sx }: Pick<BoxProps, 'children' | 'sx'>) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isVisible = useMainInView(containerRef, '0px 0px -10% 0px');

  return (
    <Box className={isVisible ? REVEALED_CLASS : undefined} ref={containerRef} sx={sx}>
      {children}
    </Box>
  );
};
