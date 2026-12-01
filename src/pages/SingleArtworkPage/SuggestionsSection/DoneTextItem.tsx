import { CheckIcon } from '@phosphor-icons/react';
import { Typography, Box } from '@mui/material';
import React from 'react';

import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';

type Props = { text: string };

export const DoneTextItem = ({ text }: Props) => {
  const { isMobile } = useArtyContext();

  return (
    <Box sx={{ alignItems: 'center', display: 'flex', gap: '8px' }}>
      <Box
        sx={{
          backgroundColor: NewColors().alternativeColor + 20,
          justifyContent: 'center',
          alignItems: 'center',
          borderRadius: '50%',
          display: 'flex',
          height: '16px',
          width: '16px',
        }}
      >
        <CheckIcon color={NewColors().alternativeColor} weight="bold" size={10} />
      </Box>
      <Typography
        sx={{
          fontSize: isMobile ? 12 : 14,
          fontWeight: 400,
        }}
        color={NewColors().textSecondary}
      >
        {text}
      </Typography>
    </Box>
  );
};
