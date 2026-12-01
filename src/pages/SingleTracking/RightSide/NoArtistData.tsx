import { ChartLineUpIcon } from '@phosphor-icons/react';
import { Typography, Box } from '@mui/material';

import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';

export const NoArtistData = () => {
  return (
    <Box
      sx={{
        flexDirection: 'column',
        padding: '24px',
        display: 'flex',
        width: '100%',
      }}
    >
      <Box sx={{ alignItems: 'center', display: 'flex', gap: '8px', mb: '24px' }}>
        <ChartLineUpIcon color={NewColors().alternativeColor} size={18} />
        <Typography
          sx={{
            fontWeight: 400,
            fontSize: 16,
          }}
        >
          Artist Market Analysis
        </Typography>
      </Box>
      <Box sx={{ flexDirection: 'column', padding: '32px 12px', alignItems: 'center', display: 'flex' }}>
        <Box
          sx={{
            border: `2px solid ${NewColors().borderColor}`,
            backgroundColor: NewColors().cardBackground,
            justifyContent: 'center',
            alignItems: 'center',
            borderRadius: '50%',
            display: 'flex',
            height: '64px',
            width: '64px',
            mb: '24px',
          }}
        >
          <ChartLineUpIcon color={NewColors().textSecondary} size={28} />
        </Box>
        <Typography
          sx={{
            fontWeight: 600,
            fontSize: 18,
          }}
        >
          No Artist Data Available
        </Typography>
        <Typography
          sx={{
            textAlign: 'center',
            fontWeight: 400,
            fontSize: 14,
            mt: '24px',
            mb: '32px',
          }}
          color={NewColors().textSecondary}
        >
          Artist market analysis will appear here once you have evaluated artworks in your collection.
        </Typography>
        <Box
          sx={{
            background: NewColors().cardBackground,
            padding: '12px',
            ...BoxShadowStyles,
          }}
        >
          <Typography
            sx={{
              textAlign: 'center',
              fontWeight: 400,
              fontSize: 12,
            }}
            color={NewColors().textSecondary}
          >
            Evaluate artworks from the sidebar to unlock comprehensive artist market metrics and analytics.
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};
