import { Typography, Box } from '@mui/material';
import React from 'react';

import { NewColors } from '/src/globalStyles/colors';

type Props = { description: string; stepInfo: string; title: string };

export const StepHeader = ({ description, stepInfo, title }: Props) => {
  return (
    <Box sx={{ flexDirection: 'column', display: 'flex' }}>
      <Typography
        sx={{
          fontWeight: 500,
          fontSize: 10,
        }}
        color={NewColors().textSecondary}
      >
        {stepInfo}
      </Typography>
      <Typography
        sx={{
          fontFamily: 'Libre Caslon Display',
          fontSize: 28,
        }}
      >
        {title}
      </Typography>
      <Typography
        sx={{
          fontSize: 14,
        }}
        color={NewColors().textSecondary}
      >
        {description}
      </Typography>
    </Box>
  );
};
