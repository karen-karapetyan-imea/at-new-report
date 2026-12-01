import { CheckCircleIcon, CircleIcon, InfoIcon } from '@phosphor-icons/react';
import { Typography, Box } from '@mui/material';

import { SectionHeader } from '../../UI/SectionHeader';
import SimilarityRadarChart from './RadarChart';

import { useSingleArtworkContext } from '/src/Contexts/SingleArtworkContext';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';

export const RadarChartSection = () => {
  const { singleArtworkValuationData, singleArtworkData } = useSingleArtworkContext();
  const { isMobile } = useArtyContext();

  return (
    <Box
      sx={{
        flexDirection: 'column',
        display: 'flex',
        padding: '0',
      }}
    >
      <SectionHeader
        description="Visual market analysis: Same-artist artworks positioned by sales channel (angle) and similarity score
        (distance from center). Size represents physical dimensions, thumbnails show artwork character."
        title="Artist Comparable Radar Map"
      />
      <Box
        sx={{
          padding: isMobile ? '12px' : '24px',
          flexDirection: 'column',
          display: 'flex',
        }}
      >
        <Box
          sx={{
            justifyContent: 'center',
            alignItems: 'center',
            display: 'flex',
          }}
        >
          <SimilarityRadarChart
            data={singleArtworkValuationData.similarArtworksSameArtist?.artworks}
            yourArtworkUrl={singleArtworkData.s3Url}
            height={isMobile ? 260 : undefined}
            width={isMobile ? 300 : undefined}
          />
        </Box>
        <Box
          sx={{
            mt: isMobile ? '12px' : '24px',
            flexDirection: 'column',
            display: 'flex',
          }}
        >
          <Typography
            sx={{
              fontSize: isMobile ? 12 : 14,
              fontWeight: 500,
            }}
          >
            Visual Layers & Legend
          </Typography>
          <Box
            sx={{
              flexDirection: isMobile ? 'column' : 'row',
              justifyContent: 'space-between',
              display: 'flex',
              width: '100%',
              gap: '16px',
              mt: '12px',
            }}
          >
            <Box
              sx={{
                ...BoxShadowStyles,
                backgroundColor: NewColors().cardBackground,
                width: isMobile ? '100%' : '33%',
                flexDirection: 'column',
                padding: '16px',
                display: 'flex',
                gap: '12px',
              }}
            >
              <Typography
                sx={{
                  fontWeight: 500,
                  fontSize: 12,
                }}
              >
                Size Layer (physical dimensions)
              </Typography>

              <Box sx={{ alignItems: 'center', display: 'flex', gap: '12px' }}>
                <CircleIcon color={NewColors().alternativeColor} weight="fill" size={22} />
                <Box sx={{ flexDirection: 'column', display: 'flex' }}>
                  <Typography
                    sx={{
                      fontWeight: 700,
                      fontSize: 12,
                    }}
                  >
                    {'Small (<36")'}
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: 10,
                    }}
                    color={NewColors().textSecondary}
                  >
                    Compact artworks
                  </Typography>
                </Box>
              </Box>

              <Box sx={{ alignItems: 'center', display: 'flex', gap: '12px' }}>
                <CircleIcon color={NewColors().alternativeColor} weight="fill" size={30} />
                <Box sx={{ flexDirection: 'column', display: 'flex' }}>
                  <Typography
                    sx={{
                      fontWeight: 700,
                      fontSize: 12,
                    }}
                  >
                    {'Medium (36-42")'}
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: 10,
                    }}
                    color={NewColors().textSecondary}
                  >
                    Standard size range
                  </Typography>
                </Box>
              </Box>

              <Box sx={{ alignItems: 'center', display: 'flex', gap: '12px' }}>
                <CircleIcon color={NewColors().alternativeColor} weight="fill" size={38} />
                <Box sx={{ flexDirection: 'column', display: 'flex' }}>
                  <Typography
                    sx={{
                      fontWeight: 700,
                      fontSize: 12,
                    }}
                  >
                    {'Large (>42")'}
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: 10,
                    }}
                    color={NewColors().textSecondary}
                  >
                    Statement pieces
                  </Typography>
                </Box>
              </Box>
            </Box>

            <Box
              sx={{
                ...BoxShadowStyles,
                backgroundColor: NewColors().cardBackground,
                width: isMobile ? '100%' : '33%',
                flexDirection: 'column',
                padding: '16px',
                display: 'flex',
                gap: '12px',
              }}
            >
              <Typography
                sx={{
                  fontWeight: 500,
                  fontSize: 12,
                }}
              >
                Medium Layer (material type)
              </Typography>

              <Box sx={{ alignItems: 'center', display: 'flex', gap: '12px' }}>
                <CircleIcon color={NewColors().alternativeColor} weight="fill" size={14} />
                <Typography
                  sx={{
                    fontWeight: 600,
                    fontSize: 12,
                  }}
                >
                  Oil on canvas
                </Typography>
              </Box>

              <Box sx={{ alignItems: 'center', display: 'flex', gap: '12px' }}>
                <CircleIcon color={NewColors().alternativeColor} weight="fill" size={14} />
                <Typography
                  sx={{
                    fontWeight: 600,
                    fontSize: 12,
                  }}
                >
                  Acrylic
                </Typography>
              </Box>

              <Box
                sx={{
                  borderBottom: `1px solid ${NewColors().borderColor}`,
                  paddingBottom: '12px',
                  alignItems: 'center',
                  display: 'flex',
                  gap: '12px',
                }}
              >
                <CircleIcon color={NewColors().alternativeColor} weight="fill" size={14} />
                <Typography
                  sx={{
                    fontWeight: 600,
                    fontSize: 12,
                  }}
                >
                  Mixed media
                </Typography>
              </Box>

              <Box sx={{ marginTop: 'auto' }}>
                <Typography
                  sx={{
                    fontSize: 10,
                  }}
                  color={NewColors().textSecondary}
                >
                  Shown in artwork thumbnails and tooltips
                </Typography>
              </Box>
            </Box>

            <Box
              sx={{
                ...BoxShadowStyles,
                backgroundColor: NewColors().cardBackground,
                width: isMobile ? '100%' : '33%',
                flexDirection: 'column',
                padding: '16px',
                display: 'flex',
                gap: '12px',
              }}
            >
              <Box sx={{ alignItems: 'center', display: 'flex', gap: '6px' }}>
                <Typography
                  sx={{
                    fontWeight: 500,
                    fontSize: 12,
                  }}
                >
                  Status & Positioning
                </Typography>
              </Box>

              <Box sx={{ alignItems: 'center', display: 'flex', gap: '12px' }}>
                <CheckCircleIcon color={NewColors().alternativeColor} weight="fill" size={22} />
                <Box sx={{ flexDirection: 'column', display: 'flex' }}>
                  <Typography
                    sx={{
                      fontWeight: 700,
                      fontSize: 12,
                    }}
                    color={NewColors().alternativeColor}
                  >
                    Sold Transaction
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: 10,
                    }}
                    color={NewColors().textSecondary}
                  >
                    Confirmed final price
                  </Typography>
                </Box>
              </Box>

              <Box
                sx={{
                  borderBottom: `1px solid ${NewColors().borderColor}`,
                  alignItems: 'center',
                  display: 'flex',
                  gap: '12px',
                  pb: '12px',
                }}
              >
                <CircleIcon color={NewColors().invalid} size={22} />
                <Box sx={{ flexDirection: 'column', display: 'flex' }}>
                  <Typography
                    sx={{
                      fontWeight: 700,
                      fontSize: 12,
                    }}
                    color={NewColors().invalid}
                  >
                    Asking Price
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: 10,
                    }}
                    color={NewColors().textSecondary}
                  >
                    Listed, not sold
                  </Typography>
                </Box>
              </Box>

              <Box
                sx={{
                  flexDirection: 'column',
                  marginTop: 'auto',
                  display: 'flex',
                }}
              >
                <Typography
                  sx={{
                    fontWeight: 700,
                    fontSize: 12,
                  }}
                >
                  Distance = Similarity
                </Typography>
                <Typography
                  sx={{
                    fontSize: 10,
                  }}
                  color={NewColors().textSecondary}
                >
                  Closer to center = Higher match score based on medium, size, period, and subject
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>

        <Box
          sx={{
            border: `1px solid ${NewColors().primary}`,
            backgroundColor: NewColors().primary + 20,
            borderRadius: '16px',
            padding: '16px',
            gap: '8px',
            mt: '24px',
          }}
        >
          <Box sx={{ flexDirection: 'column', display: 'flex' }}>
            <Box sx={{ alignItems: 'center', display: 'flex', gap: '6px' }}>
              <InfoIcon color={NewColors().textSecondary} weight="fill" size={14} />
              <Typography
                sx={{
                  fontWeight: 700,
                  fontSize: 12,
                }}
              >
                Price Normalization Applied
              </Typography>
            </Box>
            <Typography
              sx={{
                fontSize: 12,
              }}
              color={NewColors().textSecondary}
            >
              All prices adjusted for inflation, auction premiums, and platform fees to enable direct
              comparison across different sales channels and time periods.
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};
