import { FileTextIcon, InfoIcon } from '@phosphor-icons/react';
import { Typography, Box } from '@mui/material';

import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';

export const NoEvaluatedArtworks = () => {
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
        No Evaluated Artworks
      </Typography>
      <Typography
        sx={{
          textAlign: 'center',
          fontWeight: 400,
          fontSize: 16,
          width: '56%',
          mt: '12px',
          mb: '24px',
        }}
        color={NewColors().textSecondary}
      >
        This collection doesn't have any evaluated artworks yet. Artworks must be evaluated before they can be
        tracked on the Trading Floor.
      </Typography>
      <Box
        sx={{
          ...BoxShadowStyles,
          padding: '16px',
          display: 'flex',
          width: '56%',
          gap: '8px',
          mb: '24px',
        }}
      >
        <FileTextIcon color={NewColors().alternativeColor} size={18} />
        <Box sx={{ flexDirection: 'column', display: 'flex', gap: '6px' }}>
          <Typography
            sx={{
              fontWeight: 600,
              fontSize: 14,
              mb: '4px',
            }}
          >
            How to Start Tracking:
          </Typography>
          <Typography
            sx={{
              fontWeight: 400,
              fontSize: 14,
            }}
            color={NewColors().textSecondary}
          >
            1. Select an artwork from the left sidebar
          </Typography>
          <Typography
            sx={{
              fontWeight: 400,
              fontSize: 14,
            }}
            color={NewColors().textSecondary}
          >
            2. Click "Evaluate Artwork" to get a valuation
          </Typography>
          <Typography
            sx={{
              fontWeight: 400,
              fontSize: 14,
            }}
            color={NewColors().textSecondary}
          >
            3. Once evaluated, click "Track" to view it on the Trading Floor
          </Typography>
        </Box>
      </Box>
      <Typography
        sx={{
          textAlign: 'center',
          fontWeight: 400,
          fontSize: 14,
          width: '56%',
        }}
        color={NewColors().textSecondary}
      >
        Start by evaluating artworks to unlock real-time tracking and market analysis.
      </Typography>
    </Box>
  );
};
