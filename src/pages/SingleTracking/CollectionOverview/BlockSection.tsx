import { Typography, Box } from '@mui/material';
import React from 'react';

import { CollectionItemType } from '../../Collections/constants';

import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { AnimatedNumber } from '/src/common/motion';
import { formatNumber } from '/src/utils';

const formatCents = (value: number) => (value ? formatNumber(value.toFixed(2)) : '0');

type Props = {
  blockRef: React.RefObject<HTMLDivElement | null>;
  singleCollection: CollectionItemType | null;
};

export const BlockSection = ({ singleCollection, blockRef }: Props) => {
  const { isMobile } = useArtyContext();

  return (
    <Box
      sx={{
        flexWrap: isMobile ? 'wrap' : '',
        flexDirection: 'row',
        display: 'flex',
        gap: '12px',
        mt: '12px',
      }}
    >
      <Box
        sx={{
          backgroundColor: NewColors().alternativeColor + 20,
          width: isMobile ? '48%' : '32%',
          flexDirection: 'column',
          borderRadius: '16px',
          display: 'flex',
          padding: '12px',
          gap: '4px',
        }}
        ref={blockRef}
      >
        <Typography
          sx={{
            fontSize: isMobile ? 12 : 14,
            fontWeight: 400,
          }}
          color={NewColors().textSecondary}
        >
          Total Value
        </Typography>
        <Typography
          sx={{
            fontSize: isMobile ? 18 : 22,
            fontWeight: 600,
            height: '45px',
          }}
          color={NewColors().alternativeColor}
        >
          $<AnimatedNumber value={Number(singleCollection?.value) || 0} format={formatCents} />
        </Typography>
      </Box>

      <Box
        sx={{
          backgroundColor: NewColors().secondary + 20,
          paddingLeft: isMobile ? '24px' : '',
          width: isMobile ? '48%' : '32%',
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
          Artworks
        </Typography>
        <Typography
          sx={{
            fontSize: isMobile ? 18 : 22,
            fontWeight: 600,
            height: '45px',
          }}
          color={NewColors().textPrimary}
        >
          {singleCollection?.artworksCount || 0}
        </Typography>
      </Box>

      <Box
        sx={{
          backgroundColor: NewColors().primary + 20,
          paddingLeft: isMobile ? '24px' : '',
          marginTop: isMobile ? '12px' : '0',
          width: isMobile ? '100%' : '32%',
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
          Avg per Artwork
        </Typography>
        <Typography
          sx={{
            fontSize: isMobile ? 18 : 22,
            fontWeight: 600,
            height: '45px',
          }}
          color={NewColors().primary}
        >
          $<AnimatedNumber value={Number(singleCollection?.avgPerArtwork) || 0} format={formatCents} />
        </Typography>
      </Box>
    </Box>
  );
};
