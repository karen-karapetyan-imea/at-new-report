import { Typography, Box } from '@mui/material';

import { useSingleArtworkContext } from '/src/Contexts/SingleArtworkContext';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';

export const ArtistMarketContext = () => {
  const { singleArtworkValuationData } = useSingleArtworkContext();

  const { isMobile } = useArtyContext();

  const generateColor = (value: string) => {
    if (value === 'Emerging' || value === 'Rising') return NewColors().alternativeColor;
    if (value === 'Mid-Career') return NewColors().primary;
    if (value === 'Established') return NewColors().warning;
    if (value === 'Blue Chip') return '#1B4EF5';
    return NewColors().textPrimary;
  };

  const generateColor2 = (value: string) => {
    if (value === 'Very High') return NewColors().alternativeColor;
    if (value === 'High') return NewColors().primary;
    if (value === 'Moderate') return NewColors().warning;
    if (value === 'Low') return NewColors().invalid;
    return NewColors().textPrimary;
  };

  const generateColor3 = (value: string) => {
    if (value === 'Growing' || value === 'Strong Growth') return NewColors().alternativeColor;
    if (value === 'Stable+') return NewColors().primary;
    if (value === 'Stable') return NewColors().warning;
    if (value === 'No Data') return NewColors().invalid;
    return NewColors().textPrimary;
  };

  return (
    <Box
      sx={{
        borderTop: `1px solid ${NewColors().borderColor}`,
        padding: isMobile ? '12px' : '24px',
        flexDirection: 'column',
        display: 'flex',
        width: '100%',
        gap: '16px',
      }}
    >
      <Typography
        sx={{
          fontSize: isMobile ? 14 : 20,
          fontWeight: 600,
        }}
      >
        Artist Market Context
      </Typography>
      <Box
        sx={{
          padding: isMobile ? '12px' : '24px',
          ...BoxShadowStyles,
          backgroundColor: NewColors().cardBackground,
        }}
      >
        <Box
          sx={{
            '& span': {
              color: `${NewColors().textPrimary} !important`,
              fontSize: '14px !important',
              fontWeight: '400',
            },
            '& p': {
              color: `${NewColors().textSecondary} !important`,
              fontSize: '14px !important',
              fontWeight: '400',
            },
            '& a': {
              color: `${NewColors().primary} !important`,
              fontSize: '14px !important',
              fontWeight: '500',
            },
          }}
          dangerouslySetInnerHTML={{
            __html: singleArtworkValuationData.artistMarketContext?.summary_text,
          }}
        />
      </Box>

      <Box
        sx={{
          flexWrap: isMobile ? 'wrap' : '',
          justifyContent: 'space-between',
          gap: isMobile ? '12px' : '24px',
          display: 'flex',
          width: '100%',
        }}
      >
        <Box
          sx={{
            width: isMobile ? '48%' : '25%',
            ...BoxShadowStyles,
            backgroundColor: NewColors().cardBackground,
            height: isMobile ? '' : '88px',
            justifyContent: 'center',
            alignItems: 'flex-start',
            flexDirection: 'column',
            display: 'flex',
            padding: '12px',
          }}
        >
          <Typography
            sx={{
              fontWeight: 500,
              fontSize: 10,
            }}
            color={NewColors().textSecondary}
          >
            Career Stage
          </Typography>
          <Typography
            sx={{
              fontWeight: isMobile ? 600 : 700,
              fontSize: isMobile ? 14 : 18,
            }}
            color={generateColor(singleArtworkValuationData.artistMarketContext?.career_stage)}
          >
            {singleArtworkValuationData.artistMarketContext?.career_stage}
          </Typography>
          <Typography
            sx={{
              fontSize: isMobile ? 10 : 12,
            }}
            color={NewColors().textSecondary}
          >
            {singleArtworkValuationData.artistMarketContext?.career_stage_description}
          </Typography>
        </Box>

        <Box
          sx={{
            width: isMobile ? '48%' : '25%',
            ...BoxShadowStyles,
            backgroundColor: NewColors().cardBackground,
            height: isMobile ? '' : '88px',
            justifyContent: 'center',
            alignItems: 'flex-start',
            flexDirection: 'column',
            display: 'flex',
            padding: '12px',
          }}
        >
          <Typography
            sx={{
              fontWeight: 500,
              fontSize: 10,
            }}
            color={NewColors().textSecondary}
          >
            Market Activity
          </Typography>
          <Typography
            sx={{
              fontWeight: isMobile ? 600 : 700,
              fontSize: isMobile ? 14 : 18,
            }}
            color={generateColor2(singleArtworkValuationData.artistMarketContext?.market_activity)}
          >
            {singleArtworkValuationData.artistMarketContext?.market_activity}
          </Typography>
          <Typography
            sx={{
              fontSize: isMobile ? 10 : 12,
            }}
            color={NewColors().textSecondary}
          >
            {singleArtworkValuationData.artistMarketContext?.market_activity_description}
          </Typography>
        </Box>

        <Box
          sx={{
            width: isMobile ? '48%' : '25%',
            ...BoxShadowStyles,
            backgroundColor: NewColors().cardBackground,
            height: isMobile ? '' : '88px',
            justifyContent: 'center',
            alignItems: 'flex-start',
            flexDirection: 'column',
            display: 'flex',
            padding: '12px',
          }}
        >
          <Typography
            sx={{
              fontWeight: 500,
              fontSize: 10,
            }}
            color={NewColors().textSecondary}
          >
            Exhibition
          </Typography>
          <Typography
            sx={{
              fontWeight: isMobile ? 600 : 700,
              fontSize: isMobile ? 14 : 18,
            }}
            color={NewColors().alternativeColor}
          >
            {singleArtworkValuationData.artistMarketContext?.exhibition_count}
          </Typography>
          <Typography
            sx={{
              fontSize: isMobile ? 10 : 12,
            }}
            color={NewColors().textSecondary}
          >
            {singleArtworkValuationData.artistMarketContext?.exhibition_years}
          </Typography>
        </Box>

        <Box
          sx={{
            width: isMobile ? '48%' : '25%',
            ...BoxShadowStyles,
            backgroundColor: NewColors().cardBackground,
            height: isMobile ? '' : '88px',
            justifyContent: 'center',
            alignItems: 'flex-start',
            flexDirection: 'column',
            display: 'flex',
            padding: '12px',
          }}
        >
          <Typography
            sx={{
              fontWeight: 500,
              fontSize: 10,
            }}
            color={NewColors().textSecondary}
          >
            Price Momentum
          </Typography>
          <Typography
            sx={{
              fontWeight: isMobile ? 600 : 700,
              fontSize: isMobile ? 14 : 18,
            }}
            color={generateColor3(singleArtworkValuationData.artistMarketContext?.price_momentum)}
          >
            {singleArtworkValuationData.artistMarketContext?.price_momentum}
          </Typography>
          <Typography
            sx={{
              fontSize: isMobile ? 10 : 12,
            }}
            color={NewColors().textSecondary}
          >
            {singleArtworkValuationData.artistMarketContext?.price_momentum_description}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};
