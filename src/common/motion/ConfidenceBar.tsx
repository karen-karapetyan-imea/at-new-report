import { Box } from '@mui/material';

import { growXSx } from './sx';

import { NewColors } from '/src/globalStyles/colors';

/** Thin bar along the bottom edge of a `position: relative; overflow: hidden` parent. */
export const ConfidenceBar = ({ percent }: { percent: number }) => (
  <Box
    sx={{
      ...growXSx(),
      width: `${Math.min(Math.max(percent, 0), 100)}%`,
      backgroundColor: NewColors().alternativeColor,
      position: 'absolute',
      height: '2px',
      bottom: 0,
      left: 0,
    }}
  />
);
