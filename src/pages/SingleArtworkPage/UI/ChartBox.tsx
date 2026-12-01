import { useDeferredValue, ReactNode, useRef } from 'react';
import { Box } from '@mui/material';

import { useMainInView } from '/src/common/motion';

type Props = {
  children: ReactNode;
  height: number;
};

/** Mounts a MUI X chart when it scrolls into view, so its draw-in animation is actually seen. */
export const ChartBox = ({ children, height }: Props) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isVisible = useMainInView(containerRef, '0px 0px -10% 0px');
  const shouldMount = useDeferredValue(isVisible);

  return (
    <Box sx={{ minHeight: height, width: '100%' }} ref={containerRef}>
      {shouldMount && children}
    </Box>
  );
};
