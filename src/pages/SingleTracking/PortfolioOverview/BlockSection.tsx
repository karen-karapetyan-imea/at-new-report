import { Typography, Box } from '@mui/material';
import React from 'react';

import { AnimatedNumber, revealItemSx } from '/src/common/motion';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';

type Props = { portfolioOverview: object };

export const BlockSection = ({ portfolioOverview }: Props) => {
  const { isMobile } = useArtyContext();

  return (
    <Box
      sx={{
        flexWrap: isMobile ? 'wrap' : '',
        justifyContent: 'space-between',
        display: 'flex',
        gap: '12px',
        mt: '12px',
      }}
    >
      <Box
        sx={{
          ...revealItemSx(0),
          backgroundColor: NewColors().alternativeColor + 20,
          width: isMobile ? '48%' : '33%',
          flexDirection: 'column',
          borderRadius: '16px',
          display: 'flex',
          padding: '12px',
          gap: '4px',
        }}
      >
        <Typography
          sx={{
            fontSize: isMobile ? 12 : 14,
            fontWeight: 400,
          }}
          color={NewColors().textSecondary}
        >
          Total Portfolio Value
        </Typography>
        <Typography
          sx={{
            fontSize: isMobile ? 18 : 22,
            fontWeight: 600,
          }}
          color={NewColors().alternativeColor}
        >
          {}${/* @ts-ignore */}
          <AnimatedNumber value={Number(portfolioOverview?.totalPortfolioValue) || 0} />
        </Typography>
        {/* @ts-ignore */}
        {portfolioOverview?.totalPortfolioGrowth?.percent && (
          <Typography
            sx={{
              fontSize: isMobile ? 12 : 14,
              fontWeight: 400,
            }}
            color={NewColors().textSecondary}
          >
            {/* @ts-ignore */}
            {}+{portfolioOverview?.totalPortfolioGrowth?.percent || 0}% {/* @ts-ignore */}
            {portfolioOverview?.totalPortfolioGrowth?.periodDays} days
          </Typography>
        )}
      </Box>

      <Box
        sx={{
          ...revealItemSx(2),
          backgroundColor: NewColors().secondary + 20,
          paddingLeft: isMobile ? '24px' : '',
          width: isMobile ? '48%' : '33%',
          flexDirection: 'column',
          borderRadius: '16px',
          display: 'flex',
          padding: '12px',
          gap: '4px',
        }}
      >
        <Typography
          sx={{
            fontSize: isMobile ? 12 : 14,
            fontWeight: 400,
          }}
          color={NewColors().textSecondary}
        >
          Total Holdings
        </Typography>
        <Typography
          sx={{
            fontSize: isMobile ? 18 : 22,
            fontWeight: 600,
          }}
          color={NewColors().textPrimary}
        >
          {/* @ts-ignore */}
          {portfolioOverview?.totalHoldings || 0}
        </Typography>
        <Typography
          sx={{
            fontSize: isMobile ? 12 : 14,
            fontWeight: 400,
          }}
          color={NewColors().textSecondary}
        >
          Artworks in portfolio
        </Typography>
      </Box>

      <Box
        sx={{
          ...revealItemSx(4),
          backgroundColor: NewColors().primary + 20,
          paddingLeft: isMobile ? '24px' : '',
          width: isMobile ? '100%' : '33%',
          flexDirection: 'column',
          borderRadius: '16px',
          padding: '12px',
          display: 'flex',
          gap: '4px',
        }}
      >
        <Typography
          sx={{
            fontSize: isMobile ? 12 : 14,
            fontWeight: 400,
          }}
          color={NewColors().textSecondary}
        >
          Avg. Artworks Value
        </Typography>
        <Typography
          sx={{
            fontSize: isMobile ? 18 : 22,
            fontWeight: 600,
          }}
          color={NewColors().primary}
        >
          {/* @ts-ignore */}
          {}${portfolioOverview?.avgArtworkValue || 0}
        </Typography>
        <Typography
          sx={{
            fontSize: isMobile ? 12 : 14,
            fontWeight: 400,
          }}
          color={NewColors().textSecondary}
        >
          Per artwork
        </Typography>
      </Box>
    </Box>
  );
};
