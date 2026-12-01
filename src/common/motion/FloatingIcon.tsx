import { Box } from '@mui/material';
import { ReactNode } from 'react';

import { enterSx, floatSx } from './sx';
import { DURATION } from './tokens';

const glow = 'drop-shadow(0 8px 14px color-mix(in srgb, var(--mui-palette-primary-main) 40%, transparent))';

/** Icon of an empty state: pops in, then bobs slowly over a soft glow of the accent colour. */
export const FloatingIcon = ({ children }: { children: ReactNode }) => (
  <Box sx={{ ...enterSx('pop', { duration: DURATION.pop }), display: 'flex' }}>
    <Box sx={{ ...floatSx(), display: 'flex', filter: glow }}>{children}</Box>
  </Box>
);
