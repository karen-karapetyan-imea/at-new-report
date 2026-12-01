import { Typography, Box } from '@mui/material';
import React from 'react';

import { NewColors } from '/src/globalStyles/colors';

export const ChatHeader = () => {
  return (
    <Box
      sx={{
        borderBottom: `1px solid ${NewColors().borderColor}`,
        alignItems: 'center',
        display: 'flex',
        padding: '12px',
        width: '100%',
        gap: '8px',
      }}
    >
      <Box
        sx={{
          backgroundColor: NewColors().alternativeColor,
          justifyContent: 'center',
          alignItems: 'center',
          position: 'relative',
          borderRadius: '50%',
          display: 'flex',
          height: '48px',
          width: '48px',
        }}
      >
        <Typography color="white">SM</Typography>
        <Box
          sx={{
            border: `3px solid ${NewColors().cardBackground}`,
            backgroundColor: NewColors().alternativeColor,
            position: 'absolute',
            borderRadius: '50%',
            height: '14px',
            width: '14px',
            right: '2px',
            bottom: '0',
          }}
        />
      </Box>
      <Box sx={{ flexDirection: 'column', display: 'flex' }}>
        <Box sx={{ alignItems: 'center', display: 'flex', gap: '8px' }}>
          <Typography
            sx={{
              fontWeight: 500,
              fontSize: 16,
            }}
          >
            Sarah Mitchell
          </Typography>
          <Box
            sx={{
              backgroundColor: NewColors().alternativeColor + 30,
              borderRadius: '8px',
              padding: '2px 8px',
            }}
          >
            <Typography
              sx={{
                fontWeight: 500,
                fontSize: 8,
              }}
              color={NewColors().alternativeColor}
            >
              MANAGER
            </Typography>
          </Box>
        </Box>
        <Typography
          sx={{
            fontWeight: 400,
            fontSize: 14,
          }}
          color={NewColors().textSecondary}
        >
          Senior Art Advisor · Online
        </Typography>
      </Box>
    </Box>
  );
};
