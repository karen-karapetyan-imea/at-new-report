import { InfoIcon } from '@phosphor-icons/react';
import { Typography, Box } from '@mui/material';

import { NewColors } from '/src/globalStyles/colors';

export const NoArtworks = () => {
  return (
    <Box
      sx={{
        justifyContent: 'center',
        flexDirection: 'column',
        alignItems: 'center',
        display: 'flex',
        width: '100%',
        mt: '92px',
      }}
    >
      <Box
        sx={{
          border: `2px solid ${NewColors().primary}`,
          backgroundColor: NewColors().primary + 10,
          justifyContent: 'center',
          alignItems: 'center',
          borderRadius: '50%',
          display: 'flex',
          height: '80px',
          width: '80px',
          mb: '24px',
        }}
      >
        <InfoIcon color={NewColors().primary} size={38} />
      </Box>
      <Typography
        sx={{
          fontWeight: 700,
          fontSize: 24,
        }}
      >
        No artworks in collection
      </Typography>
      <Typography
        sx={{
          textAlign: 'center',
          fontWeight: 400,
          fontSize: 16,
          width: '56%',
          mt: '12px',
        }}
        color={NewColors().textSecondary}
      >
        This collection no longer has any artworks. Tracking has been disabled.
      </Typography>
    </Box>
  );
};
