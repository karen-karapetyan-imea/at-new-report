import { Typography, Box } from '@mui/material';
import React from 'react';

import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';
import { formatNumber } from '/src/utils';

type Props = { bestPerformer: object; itemsTracking: number };

export const BottomSection = ({ bestPerformer, itemsTracking }: Props) => {
  const { isMobile } = useArtyContext();

  return (
    <Box
      sx={{
        flexDirection: isMobile ? 'column' : 'row',
        display: 'flex',
        width: '100%',
        gap: '12px',
        mt: '12px',
      }}
    >
      <Box
        sx={{
          ...BoxShadowStyles,
          alignItems: isMobile ? 'flex-start' : 'center',
          backgroundColor: NewColors().cardBackground,
          flexDirection: isMobile ? 'column' : 'row',
          width: isMobile ? '100%' : '67%',
          padding: '12px',
          display: 'flex',
          gap: '12px',
        }}
      >
        {bestPerformer ? (
          <>
            <Box
              sx={{
                // @ts-ignore
                backgroundImage: `url("${bestPerformer?.artwork.s3Url}")`,
                backgroundColor: NewColors().blockBackground,
                height: isMobile ? '200px' : '100%',
                width: isMobile ? '100%' : '40%',
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'center',
                backgroundSize: 'contain',
                position: 'relative',
                borderRadius: '16px',
              }}
            ></Box>
            <Box
              sx={{
                width: isMobile ? '100%' : '60%',
                alignItems: 'flex-start',
                flexDirection: 'column',
                display: 'flex',
                height: '100%',
                gap: '12px',
              }}
            >
              <Typography
                sx={{
                  fontSize: isMobile ? 12 : 14,
                  fontWeight: 500,
                }}
              >
                Best Performer
              </Typography>
              <Box sx={{ flexDirection: 'column', display: 'flex' }}>
                <Typography
                  sx={{
                    fontWeight: 400,
                    fontSize: 10,
                  }}
                  color={NewColors().textSecondary}
                >
                  Artwork Title
                </Typography>
                <Typography
                  sx={{
                    fontWeight: isMobile ? 500 : 600,
                    fontSize: isMobile ? 12 : 14,
                  }}
                  color={NewColors().alternativeColor}
                >
                  {/* @ts-ignore */}
                  {bestPerformer?.artwork.title}
                </Typography>
              </Box>
              <Box sx={{ flexDirection: 'column', display: 'flex' }}>
                <Typography
                  sx={{
                    fontWeight: 400,
                    fontSize: 10,
                  }}
                  color={NewColors().textSecondary}
                >
                  Artist
                </Typography>
                <Typography
                  sx={{
                    fontWeight: isMobile ? 500 : 600,
                    fontSize: isMobile ? 12 : 14,
                  }}
                >
                  {/* @ts-ignore */}
                  {bestPerformer?.artwork.artist.name}
                </Typography>
              </Box>
              <Box sx={{ flexDirection: 'column', display: 'flex' }}>
                <Typography
                  sx={{
                    fontWeight: 400,
                    fontSize: 10,
                  }}
                  color={NewColors().textSecondary}
                >
                  Current value
                </Typography>
                <Typography
                  sx={{
                    fontWeight: isMobile ? 500 : 600,
                    fontSize: isMobile ? 12 : 14,
                  }}
                  color={NewColors().primary}
                >
                  {/* @ts-ignore */}
                  {}${bestPerformer?.currentValue ? formatNumber(bestPerformer?.currentValue) : 0}
                </Typography>
              </Box>
            </Box>
          </>
        ) : (
          <Typography
            sx={{
              textAlign: 'center',
              fontWeight: 600,
              width: '100%',
              fontSize: 18,
            }}
            color={NewColors().textSecondary}
          >
            No Artwork
          </Typography>
        )}
      </Box>
      <Box
        sx={{
          backgroundColor: NewColors().alternativeColor + 20,
          width: isMobile ? '100%' : '33%',
          justifyContent: 'space-between',
          flexDirection: 'column',
          borderRadius: '16px',
          display: 'flex',
          padding: '12px',
          gap: '4px',
        }}
      >
        <Typography
          sx={{
            fontWeight: 400,
            fontSize: 14,
          }}
          color={NewColors().alternativeColor}
        >
          Live Tracking
        </Typography>
        <Typography
          sx={{
            fontSize: isMobile ? 32 : 42,
            textAlign: 'center',
            fontWeight: 700,
          }}
          color={NewColors().alternativeColor}
        >
          {itemsTracking || 0}
        </Typography>
        <Typography
          sx={{
            textAlign: 'center',
            fontWeight: 400,
            fontSize: 14,
          }}
          color={NewColors().textSecondary}
        >
          Item Tracking
        </Typography>
      </Box>
    </Box>
  );
};
