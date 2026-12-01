import { CheckCircleIcon } from '@phosphor-icons/react';
import { Typography, Box } from '@mui/material';

import { useSingleArtworkContext } from '/src/Contexts/SingleArtworkContext';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';
import { formatNumber } from '/src/utils';

const colors = [
  NewColors().alternativeColor,
  NewColors().alternativeColor,
  NewColors().alternativeColor,
  NewColors().alternativeColor,
];

export const MarketPerformance = () => {
  const { singleArtworkValuationData } = useSingleArtworkContext();
  const { isMobile } = useArtyContext();

  return (
    <Box
      sx={{
        flexDirection: 'column',
        display: 'flex',
        width: '100%',
        mt: '24px',
      }}
    >
      <Box
        sx={{
          paddingBottom: isMobile ? '12px' : '24px',
          flexDirection: 'column',
          display: 'flex',
          width: '100%',
        }}
      >
        <Typography
          sx={{
            fontSize: isMobile ? 14 : 20,
            fontWeight: 600,
          }}
        >
          Market Performance Details
        </Typography>
        <Typography
          sx={{
            fontSize: isMobile ? 8 : 10,
            fontWeight: 400,
          }}
          color={NewColors().textSecondary}
        >
          Comprehensive market analytics
        </Typography>
      </Box>

      <Box
        sx={{
          flexDirection: isMobile ? 'column' : 'row',
          gap: isMobile ? '12px' : '24px',
          display: 'flex',
          width: '100%',
        }}
      >
        <Box
          sx={{
            width: isMobile ? '100%' : '50%',
            ...BoxShadowStyles,
            backgroundColor: NewColors().cardBackground,
            padding: isMobile ? '12px' : '24px',
            flexDirection: 'column',
            display: 'flex',
            gap: '8px',
          }}
        >
          <Box sx={{ alignItems: 'center', display: 'flex', gap: '8px' }}>
            <Typography
              sx={{
                fontWeight: 500,
                fontSize: 14,
              }}
              color={NewColors().textSecondary}
            >
              Total Works Tracked
            </Typography>
          </Box>
          <Typography
            sx={{
              fontWeight: 600,
              fontSize: 22,
            }}
            color={NewColors().alternativeColor}
          >
            {singleArtworkValuationData.marketPerformanceDetails?.total_works_tracked}
          </Typography>
          <Typography
            sx={{
              fontWeight: 500,
              fontSize: 14,
            }}
            color={NewColors().textSecondary}
          >
            artworks in database
          </Typography>
        </Box>

        <Box
          sx={{
            width: isMobile ? '100%' : '50%',
            ...BoxShadowStyles,
            backgroundColor: NewColors().cardBackground,
            padding: isMobile ? '12px' : '24px',
            flexDirection: 'column',
            display: 'flex',
            gap: '8px',
          }}
        >
          <Box sx={{ alignItems: 'center', display: 'flex', gap: '8px' }}>
            <Typography
              sx={{
                fontWeight: 500,
                fontSize: 14,
              }}
              color={NewColors().textSecondary}
            >
              Average Price
            </Typography>
          </Box>
          <Typography
            sx={{
              fontWeight: 600,
              fontSize: 22,
            }}
            color={NewColors().alternativeColor}
          >
            ${formatNumber(singleArtworkValuationData.marketPerformanceDetails?.avg_price_usd)}
          </Typography>
          <Typography
            sx={{
              fontWeight: 500,
              fontSize: 14,
            }}
            color={NewColors().textSecondary}
          >
            YoY growth
          </Typography>
        </Box>
      </Box>

      <Box
        sx={{
          flexDirection: isMobile ? 'column' : 'row',
          gap: isMobile ? '12px' : '24px',
          mt: isMobile ? '12px' : '24px',
          display: 'flex',
          width: '100%',
        }}
      >
        <Box
          sx={{
            width: isMobile ? '100%' : '50%',
            ...BoxShadowStyles,
            backgroundColor: NewColors().cardBackground,
            padding: isMobile ? '12px' : '24px',
            flexDirection: 'column',
            display: 'flex',
            gap: '8px',
          }}
        >
          <Box sx={{ alignItems: 'center', display: 'flex', gap: '8px' }}>
            <Typography
              sx={{
                fontWeight: 500,
                fontSize: 14,
              }}
              color={NewColors().textSecondary}
            >
              Price Range
            </Typography>
          </Box>
          <Typography
            sx={{
              fontWeight: 600,
              fontSize: 22,
            }}
            color={NewColors().primary}
          >
            {singleArtworkValuationData.marketPerformanceDetails?.price_range || 0}
          </Typography>
          <Typography
            sx={{
              fontWeight: 500,
              fontSize: 14,
            }}
            color={NewColors().textSecondary}
          >
            market spread
          </Typography>
        </Box>

        <Box
          sx={{
            width: isMobile ? '100%' : '50%',
            ...BoxShadowStyles,
            backgroundColor: NewColors().cardBackground,
            padding: isMobile ? '12px' : '24px',
            flexDirection: 'column',
            display: 'flex',
            gap: '8px',
          }}
        >
          <Box sx={{ alignItems: 'center', display: 'flex', gap: '8px' }}>
            <Typography
              sx={{
                fontWeight: 500,
                fontSize: 14,
              }}
              color={NewColors().textSecondary}
            >
              Tracked Sales Velocity
            </Typography>
          </Box>
          <Typography
            sx={{
              fontWeight: 600,
              fontSize: 22,
            }}
            color={NewColors().primary}
          >
            {singleArtworkValuationData.marketPerformanceDetails?.sales_velocity}
            <Typography color={NewColors().textSecondary} component={'span'} sx={{ ml: '8px' }}>
              works/year
            </Typography>
          </Typography>
          <Typography
            sx={{
              fontWeight: 500,
              fontSize: 14,
            }}
            color={NewColors().textSecondary}
          >
            transaction rate
          </Typography>
        </Box>
      </Box>

      <Box
        sx={{
          paddingTop: isMobile ? '8px' : '24px',
          mt: isMobile ? '12px' : '16px',
          flexDirection: 'column',
          display: 'flex',
          width: '100%',
          gap: '12px',
        }}
      >
        <Typography
          sx={{
            fontSize: isMobile ? 12 : 18,
            fontWeight: 500,
          }}
        >
          Key Market Insights
        </Typography>
        {singleArtworkValuationData.marketPerformanceDetails?.key_market_insights.map(
          (item: { description: string; title: string }, index: number) => {
            return (
              <Box
                sx={{
                  padding: isMobile ? '8px 12px' : '16px',
                  alignItems: 'center',
                  ...BoxShadowStyles,
                  backgroundColor: NewColors().cardBackground,
                  display: 'flex',
                  gap: '6px',
                }}
                key={item.title}
              >
                <CheckCircleIcon size={isMobile ? 16 : 24} color={colors[index]} weight="fill" />
                <Typography
                  sx={{
                    fontWeight: isMobile ? 500 : 700,
                    fontSize: isMobile ? 10 : 14,
                    ml: '8px',
                  }}
                  component={'span'}
                >
                  {item.title}:{' '}
                </Typography>
                <Typography
                  sx={{
                    fontSize: isMobile ? 10 : 14,
                  }}
                  color={NewColors().textSecondary}
                  component={'span'}
                >
                  {item.description}
                </Typography>
              </Box>
            );
          },
        )}
      </Box>
    </Box>
  );
};
