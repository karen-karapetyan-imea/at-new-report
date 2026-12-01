import { Typography, Box } from '@mui/material';
import React from 'react';

import { NewColors } from '/src/globalStyles/colors';

export const IsUnknownArtistBlock = () => {
  return (
    <Box
      sx={{
        justifyContent: 'center',
        alignItems: 'center',
        display: 'flex',
        padding: '12px',
        width: '100%',
        mb: '12px',
      }}
    >
      <Box
        sx={{
          boxShadow: `0px 0px 10px 0px ${NewColors().invalid + 20}`,
          border: `2px solid ${NewColors().invalid + 40}`,
          borderRadius: '16px',
          padding: '12px',
          width: '100%',
        }}
      >
        <Typography
          sx={{
            textAlign: 'center',
            fontWeight: 500,
            mb: '12px',
          }}
          color={NewColors().invalid}
        >
          Artist Unknown
        </Typography>
        <Typography
          sx={{
            textAlign: 'center',
            fontSize: 12,
          }}
          color={NewColors().textSecondary}
        >
          This section cannot be completed because the artist has not been identified. Once the artist name is
          confirmed, relevant information will be added to the report.
        </Typography>
      </Box>
    </Box>
  );
};
