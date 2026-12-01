import { Typography, Box } from '@mui/material';

import { useSingleArtworkContext } from '/src/Contexts/SingleArtworkContext';
import { revealItemSx, RevealGroup } from '/src/common/motion';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';

export const BlocksSection = () => {
  const { singleArtworkValuationData } = useSingleArtworkContext();
  const { isMobile } = useArtyContext();

  const generateColor = (value: string) => {
    if (value === 'High') return NewColors().alternativeColor;
    if (value === 'Moderate') return NewColors().primary;
    if (value === 'Low') return NewColors().invalid;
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
    if (value === 'Excellent') return NewColors().alternativeColor;
    if (value === 'Good') return NewColors().primary;
    if (value === 'Moderate') return NewColors().warning;
    if (value === 'Poor' || value === 'Low') return NewColors().invalid;
    return NewColors().textPrimary;
  };

  const generateColor4 = (value: string) => {
    if (value === 'Rapidly Growing' || value === 'Growing') return NewColors().alternativeColor;
    if (value === 'Stable') return NewColors().primary;
    if (value === 'Declining') return NewColors().invalid;
    return NewColors().textPrimary;
  };

  const generateColor5 = (value: number) => {
    if (value >= 75) return NewColors().alternativeColor;
    if (value < 75 && value >= 50) return NewColors().primary;
    if (value < 50 && value >= 25) return NewColors().warning;
    if (value < 25) return NewColors().invalid;
    return NewColors().textPrimary;
  };

  return (
    <RevealGroup
      sx={{
        flexDirection: isMobile ? 'row' : 'row',
        flexWrap: isMobile ? 'wrap' : '',
        justifyContent: 'space-between',
        gap: isMobile ? '12px' : '16px',
        display: 'flex',
        width: '100%',
      }}
    >
      <Box
        sx={{
          width: isMobile ? '48%' : '20%',
          ...BoxShadowStyles,
          ...revealItemSx(0),
          backgroundColor: NewColors().cardBackground,
          padding: isMobile ? '8px 12px' : '16px',
          gap: isMobile ? '4px' : '12px',
          flexDirection: 'column',
          display: 'flex',
        }}
      >
        <Box sx={{ alignItems: 'center', display: 'flex', gap: '8px' }}>
          <Typography
            sx={{
              fontSize: isMobile ? 12 : 14,
              fontWeight: 500,
              height: '42px',
            }}
            color={NewColors().textSecondary}
          >
            Artist Performance Index
          </Typography>
        </Box>
        <Typography
          sx={{
            fontSize: isMobile ? 18 : 22,
            fontWeight: 600,
          }}
          color={generateColor5(singleArtworkValuationData.artistPerformanceIndex?.artist_index)}
        >
          {singleArtworkValuationData.artistPerformanceIndex?.artist_index}/100
        </Typography>
        <Typography
          sx={{
            fontSize: isMobile ? 10 : 14,
            fontWeight: 500,
          }}
          color={NewColors().textSecondary}
        >
          {singleArtworkValuationData.artist}
        </Typography>
      </Box>

      <Box
        sx={{
          width: isMobile ? '48%' : '20%',
          ...BoxShadowStyles,
          ...revealItemSx(1),
          backgroundColor: NewColors().cardBackground,
          padding: isMobile ? '8px 12px' : '16px',
          gap: isMobile ? '4px' : '12px',
          flexDirection: 'column',
          display: 'flex',
        }}
      >
        <Box sx={{ alignItems: 'center', display: 'flex', gap: '8px' }}>
          <Typography
            sx={{
              fontSize: isMobile ? 12 : 14,
              fontWeight: 500,
              height: '42px',
            }}
            color={NewColors().textSecondary}
          >
            Activity Level
          </Typography>
        </Box>
        <Typography
          sx={{
            fontSize: isMobile ? 18 : 22,
            fontWeight: 600,
          }}
          color={generateColor(singleArtworkValuationData.artistPerformanceIndex?.activity_level)}
        >
          {singleArtworkValuationData.artistPerformanceIndex?.activity_level}
        </Typography>
        <Typography
          sx={{
            fontSize: isMobile ? 10 : 14,
            fontWeight: 500,
          }}
          color={NewColors().textSecondary}
        >
          12 Month trailing
        </Typography>
      </Box>

      <Box
        sx={{
          width: isMobile ? '48%' : '20%',
          ...BoxShadowStyles,
          ...revealItemSx(2),
          backgroundColor: NewColors().cardBackground,
          padding: isMobile ? '8px 12px' : '16px',
          gap: isMobile ? '4px' : '12px',
          flexDirection: 'column',
          display: 'flex',
        }}
      >
        <Box sx={{ alignItems: 'center', display: 'flex', gap: '8px' }}>
          <Typography
            sx={{
              fontSize: isMobile ? 12 : 14,
              fontWeight: 500,
              height: '42px',
            }}
            color={NewColors().textSecondary}
          >
            Public Presence
          </Typography>
        </Box>
        <Typography
          color={generateColor2(singleArtworkValuationData.artistPerformanceIndex?.public_presence_label)}
          sx={{
            fontSize: isMobile ? 18 : 22,
            fontWeight: 600,
          }}
        >
          {singleArtworkValuationData.artistPerformanceIndex?.public_presence_label}
        </Typography>
      </Box>

      <Box
        sx={{
          width: isMobile ? '48%' : '20%',
          ...BoxShadowStyles,
          ...revealItemSx(3),
          backgroundColor: NewColors().cardBackground,
          padding: isMobile ? '8px 12px' : '16px',
          gap: isMobile ? '4px' : '12px',
          flexDirection: 'column',
          display: 'flex',
        }}
      >
        <Box sx={{ alignItems: 'center', display: 'flex', gap: '8px' }}>
          <Typography
            sx={{
              fontSize: isMobile ? 12 : 14,
              fontWeight: 500,
              height: '42px',
            }}
            color={NewColors().textSecondary}
          >
            Interest Growth
          </Typography>
        </Box>
        <Typography
          color={generateColor4(singleArtworkValuationData.artistPerformanceIndex?.interest_growth_label)}
          sx={{
            fontSize: isMobile ? 18 : 22,
            fontWeight: 600,
          }}
        >
          {singleArtworkValuationData.artistPerformanceIndex?.interest_growth_label}
        </Typography>
      </Box>

      <Box
        sx={{
          width: isMobile ? '100%' : '20%',
          ...BoxShadowStyles,
          ...revealItemSx(4),
          backgroundColor: NewColors().cardBackground,
          padding: isMobile ? '8px 12px' : '16px',
          alignItems: isMobile ? 'center' : '',
          gap: isMobile ? '4px' : '12px',
          flexDirection: 'column',
          display: 'flex',
        }}
      >
        <Box sx={{ alignItems: 'center', display: 'flex', gap: '8px' }}>
          <Typography
            sx={{
              fontSize: isMobile ? 12 : 14,
              fontWeight: 500,
              height: '42px',
            }}
            color={NewColors().textSecondary}
          >
            Market Performance
          </Typography>
        </Box>
        <Typography
          color={generateColor3(singleArtworkValuationData.artistPerformanceIndex?.market_performance_label)}
          sx={{
            fontSize: isMobile ? 18 : 22,
            fontWeight: 600,
          }}
        >
          {singleArtworkValuationData.artistPerformanceIndex?.market_performance_label}
        </Typography>
      </Box>
    </RevealGroup>
  );
};
