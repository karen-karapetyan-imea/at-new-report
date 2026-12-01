import { Typography, Box } from '@mui/material';
import React from 'react';

import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';

type Props = { description?: string; title: string };

export const SectionHeader = ({ description, title }: Props) => {
  const { isMobile } = useArtyContext();

  return (
    <Box
      sx={{
        p: isMobile ? '12px' : '12px 24px',
        height: isMobile ? '54px' : '72px',
        flexDirection: 'column',
        overflow: 'hidden',
        display: 'flex',
        width: '100%',
      }}
    >
      <Typography
        sx={{
          fontSize: isMobile ? 14 : 22,
          fontWeight: 600,
        }}
      >
        {title}
      </Typography>
      {description && (
        <Typography
          sx={{
            fontSize: isMobile ? 8 : 12,
            fontWeight: 400,
          }}
          color={NewColors().textSecondary}
        >
          {description}
        </Typography>
      )}
    </Box>
  );
};
