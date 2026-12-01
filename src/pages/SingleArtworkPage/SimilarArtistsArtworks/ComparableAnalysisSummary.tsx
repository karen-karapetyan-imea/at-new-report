import { ChartLineUpIcon, TrendDownIcon, TrendUpIcon, CircleIcon, PulseIcon } from '@phosphor-icons/react';
import { Typography, Box } from '@mui/material';

import { useSingleArtworkContext } from '/src/Contexts/SingleArtworkContext';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';

export const ComparableAnalysisSummary = () => {
  const { singleArtworkValuationData } = useSingleArtworkContext();
  const { isMobile } = useArtyContext();

  const valuationVsAvg = singleArtworkValuationData.similarArtistArtworks?.valuation_vs_avg;
  const isNegativeValuation = valuationVsAvg?.trimStart().startsWith('-');
  const valuationAccentColor = isNegativeValuation ? NewColors().invalid : NewColors().alternativeColor;

  const generateColor = (value: string) => {
    if (value === 'High-Range' || value === 'Above Market') return NewColors().alternativeColor;
    if (value === 'Mid-Range' || value === 'Mid-Range Strong') return NewColors().primary;
    if (value === 'Low-Range' || value === 'Below Market') return NewColors().warning;
    if (value === 'At Market' || value === 'Insufficient Data' || value === 'No Data')
      return NewColors().invalid;
    return NewColors().textPrimary;
  };

  const generateColor2 = (value: number) => {
    if (value >= 75) return NewColors().alternativeColor;
    if (value < 75 && value >= 50) return NewColors().primary;
    if (value < 50 && value >= 25) return NewColors().warning;
    if (value < 25) return NewColors().invalid;
    return NewColors().textPrimary;
  };

  return (
    <Box
      sx={{
        width: isMobile ? 'calc(100% - 24px)' : 'calc(100% - 48px)',
        ml: isMobile ? '12px' : '24px',
        mb: isMobile ? '12px' : '24px',
        flexDirection: 'column',
        display: 'flex',
        gap: '16px',
      }}
    >
      <Typography
        sx={{
          fontWeight: 600,
        }}
      >
        Comparable Analysis Summary
      </Typography>

      <Box
        sx={{
          padding: isMobile ? '8px' : '16px',
          justifyContent: 'space-between',
          ...BoxShadowStyles,
          backgroundColor: NewColors().cardBackground,
          alignItems: 'center',
          display: 'flex',
        }}
      >
        <Box sx={{ alignItems: 'center', display: 'flex', gap: '16px' }}>
          <TrendUpIcon color={NewColors().alternativeColor} size={20} />
          <Box sx={{ flexDirection: 'column', display: 'flex' }}>
            <Typography
              sx={{
                fontSize: isMobile ? 10 : 12,
                fontWeight: 500,
              }}
              color={NewColors().textSecondary}
            >
              Your Valuation
            </Typography>
            <Typography
              sx={{
                fontSize: isMobile ? 14 : 18,
                fontWeight: 600,
              }}
            >
              {singleArtworkValuationData.similarArtistArtworks?.your_valuation}
            </Typography>
          </Box>
        </Box>
        <Box
          sx={{
            backgroundColor: valuationAccentColor + 10,
            borderRadius: '8px',
            padding: '4px 12px',
            display: 'flex',
            gap: '16px',
          }}
        >
          {isNegativeValuation ? (
            <TrendDownIcon color={valuationAccentColor} size={16} />
          ) : (
            <TrendUpIcon color={valuationAccentColor} size={16} />
          )}
          <Typography
            sx={{
              fontSize: isMobile ? 10 : 12,
              fontWeight: 700,
            }}
            color={valuationAccentColor}
          >
            {valuationVsAvg}
          </Typography>
        </Box>
      </Box>

      <Box
        sx={{
          padding: isMobile ? '8px' : '16px',
          justifyContent: 'space-between',
          ...BoxShadowStyles,
          backgroundColor: NewColors().cardBackground,
          alignItems: 'center',
          display: 'flex',
        }}
      >
        <Box sx={{ alignItems: 'center', display: 'flex', gap: '16px' }}>
          <PulseIcon color={NewColors().alternativeColor} size={20} />
          <Box sx={{ flexDirection: 'column', display: 'flex' }}>
            <Typography
              sx={{
                fontSize: isMobile ? 10 : 12,
                fontWeight: 500,
              }}
              color={NewColors().textSecondary}
            >
              Market Average
            </Typography>
            <Typography
              sx={{
                fontSize: isMobile ? 14 : 18,
                fontWeight: 600,
              }}
            >
              {singleArtworkValuationData.similarArtistArtworks?.market_average}
            </Typography>
          </Box>
        </Box>
        <Box
          sx={{
            backgroundColor: NewColors().alternativeColor + 10,
            alignItems: 'center',
            borderRadius: '8px',
            padding: '4px 12px',
            display: 'flex',
            gap: '16px',
          }}
        >
          <CircleIcon color={NewColors().alternativeColor} weight="fill" size={12} />
          <Typography
            sx={{
              fontSize: isMobile ? 10 : 12,
              fontWeight: 700,
            }}
            color={NewColors().alternativeColor}
          >
            Reference Point
          </Typography>
        </Box>
      </Box>

      <Box
        sx={{
          padding: isMobile ? '8px' : '16px',
          justifyContent: 'space-between',
          ...BoxShadowStyles,
          backgroundColor: NewColors().cardBackground,
          alignItems: 'center',
          display: 'flex',
        }}
      >
        <Box sx={{ alignItems: 'center', display: 'flex', gap: '16px' }}>
          <ChartLineUpIcon color={NewColors().alternativeColor} size={20} />
          <Box sx={{ flexDirection: 'column', display: 'flex' }}>
            <Typography
              sx={{
                fontSize: isMobile ? 10 : 12,
                fontWeight: 500,
              }}
              color={NewColors().textSecondary}
            >
              Market Range
            </Typography>
            <Typography
              sx={{
                fontSize: isMobile ? 14 : 18,
                fontWeight: 600,
              }}
            >
              {singleArtworkValuationData.similarArtistArtworks?.market_range}
            </Typography>
          </Box>
        </Box>
        <Box
          sx={{
            backgroundColor: NewColors().alternativeColor + 10,
            borderRadius: '8px',
            padding: '4px 12px',
            display: 'flex',
            gap: '16px',
          }}
        >
          <Typography
            sx={{
              fontSize: isMobile ? 10 : 12,
              fontWeight: 700,
            }}
            color={NewColors().alternativeColor}
          >
            {singleArtworkValuationData.similarArtistArtworks?.variance} Variance
          </Typography>
        </Box>
      </Box>

      <Box
        sx={{
          display: 'flex',
          width: '100%',
          gap: '16px',
        }}
      >
        <Box
          sx={{
            border: `1px solid ${NewColors().primary}`,
            backgroundColor: NewColors().primary + 10,
            padding: isMobile ? '8px' : '16px',
            justifyContent: 'center',
            flexDirection: 'column',
            borderRadius: '16px',
            alignItems: 'center',
            display: 'flex',
            width: '50%',
          }}
        >
          <Typography
            sx={{
              fontSize: isMobile ? 10 : 12,
              fontWeight: 500,
            }}
            color={NewColors().textSecondary}
          >
            Your Position
          </Typography>
          <Typography
            sx={{
              fontWeight: isMobile ? 600 : 700,
              fontSize: isMobile ? 14 : 18,
            }}
            color={generateColor(singleArtworkValuationData.similarArtistArtworks?.position)}
          >
            {singleArtworkValuationData.similarArtistArtworks?.position}
          </Typography>
        </Box>

        <Box
          sx={{
            backgroundColor:
              generateColor2(singleArtworkValuationData.similarArtistArtworks?.match_quality) + 10,
            border: `1px solid ${generateColor2(singleArtworkValuationData.similarArtistArtworks?.match_quality)}`,
            padding: isMobile ? '8px' : '16px',
            justifyContent: 'center',
            flexDirection: 'column',
            borderRadius: '16px',
            alignItems: 'center',
            display: 'flex',
            width: '50%',
          }}
        >
          <Typography
            sx={{
              fontSize: isMobile ? 10 : 12,
              fontWeight: 500,
            }}
            color={NewColors().textSecondary}
          >
            Match Quality
          </Typography>
          <Typography
            sx={{
              fontWeight: isMobile ? 600 : 700,
              fontSize: isMobile ? 14 : 18,
            }}
            color={generateColor2(singleArtworkValuationData.similarArtistArtworks?.match_quality)}
          >
            {singleArtworkValuationData.similarArtistArtworks?.match_quality}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};
