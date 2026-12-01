import { CircularProgress, Typography, Box } from '@mui/material';
import React from 'react';

import { CollectionItemType } from '../../Collections/constants';

import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';
import { formatNumber } from '/src/utils';

type Props = { singleCollection: CollectionItemType | null };

export const PieChartSection = ({ singleCollection }: Props) => {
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
          backgroundColor: NewColors().cardBackground,
          width: isMobile ? '100%' : '32%',
          justifyContent: 'center',
          flexDirection: 'column',
          alignItems: 'center',
          padding: '12px',
          display: 'flex',
          gap: '12px',
        }}
      >
        <Typography
          sx={{
            textAlign: 'left',
            fontWeight: 500,
            fontSize: 16,
          }}
        >
          Valuated Artworks
        </Typography>
        <Box
          sx={{
            display: 'inline-flex',
            position: 'relative',
          }}
        >
          <CircularProgress
            sx={{
              color: NewColors().borderColor,
            }}
            variant="determinate"
            thickness={4}
            value={100}
            size={140}
          />
          <CircularProgress
            sx={{
              color: NewColors().primary,
              position: 'absolute',
              left: 0,
            }}
            value={((singleCollection?.evaluatedCount || 1) * 100) / (singleCollection?.artworksCount || 1)}
            variant="determinate"
            thickness={4}
            size={140}
          />
          <Box
            sx={{
              justifyContent: 'center',
              flexDirection: 'column',
              position: 'absolute',
              alignItems: 'center',
              display: 'flex',
              bottom: 0,
              right: 0,
              left: 0,
              top: 0,
            }}
          >
            <Typography
              sx={{
                fontWeight: 700,
                fontSize: 36,
              }}
            >
              {singleCollection?.evaluatedCount}
            </Typography>
            <Typography
              sx={{
                fontWeight: 700,
                fontSize: 14,
              }}
              color={NewColors().textSecondary}
            >
              /{singleCollection?.artworksCount}
            </Typography>
          </Box>
        </Box>
      </Box>

      <Box
        sx={{
          ...BoxShadowStyles,
          backgroundColor: NewColors().cardBackground,
          marginTop: isMobile ? '12px' : '0',
          width: isMobile ? '100%' : '65.8%',
          alignItems: 'center',
          padding: '12px',
          display: 'flex',
          gap: '12px',
        }}
      >
        {singleCollection?.topValuatedArtwork ? (
          <>
            <Box
              sx={{
                backgroundImage: `url("${singleCollection?.topValuatedArtwork?.artwork.s3Url}")`,
                backgroundColor: NewColors().blockBackground,
                height: isMobile ? '200px' : '100%',
                width: isMobile ? '50%' : '40%',
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'center',
                backgroundSize: 'contain',
                position: 'relative',
                borderRadius: '16px',
              }}
            ></Box>
            <Box
              sx={{
                alignItems: 'flex-start',
                flexDirection: 'column',
                display: 'flex',
                height: '100%',
                gap: '8px',
              }}
            >
              <Typography
                sx={{
                  fontSize: isMobile ? 12 : 14,
                  fontWeight: 500,
                }}
              >
                Top Valuated Artwork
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
                    fontSize: isMobile ? 12 : 16,
                  }}
                  color={NewColors().alternativeColor}
                >
                  {singleCollection?.topValuatedArtwork?.artwork.title}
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
                    fontSize: isMobile ? 12 : 16,
                  }}
                >
                  {singleCollection?.topValuatedArtwork?.artwork.artist.name}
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
                    fontSize: isMobile ? 12 : 16,
                  }}
                  color={NewColors().primary}
                >
                  ${formatNumber(singleCollection?.topValuatedArtwork?.value)}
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
            No Valuated Artwork In This Collection
          </Typography>
        )}
      </Box>
    </Box>
  );
};
