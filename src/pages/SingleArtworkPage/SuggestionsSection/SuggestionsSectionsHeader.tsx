import { Typography, Box } from '@mui/material';
import React from 'react';

import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';

type Props = { icon: React.ReactNode; description: string; title: string; color: string };

export const SuggestionsSectionsHeader = ({ description, color, title, icon }: Props) => {
  const { isMobile } = useArtyContext();

  return (
    <Box
      sx={{
        borderBottom: `1px solid ${NewColors().borderColor}`,
        flexDirection: isMobile ? 'column' : 'row',
        paddingBottom: '12px',
        alignItems: 'center',
        marginBottom: '12px',
        display: 'flex',
        gap: '12px',
      }}
    >
      {icon}
      <Typography
        sx={{
          fontSize: isMobile ? 12 : 16,
          fontWeight: 500,
        }}
      >
        {title}
      </Typography>
      <Box
        sx={{
          backgroundColor: color + 20,
          justifyContent: 'center',
          alignItems: 'center',
          borderRadius: '10px',
          padding: '2px 8px',
          display: 'flex',
        }}
      >
        <Typography
          sx={{
            fontSize: isMobile ? 10 : 12,
            fontWeight: 500,
          }}
          color={color}
        >
          {description}
        </Typography>
      </Box>
    </Box>
  );
};
