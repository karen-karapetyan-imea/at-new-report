import { TrendUpIcon } from '@phosphor-icons/react';
import { Typography, Box } from '@mui/material';
import { LineChart } from '@mui/x-charts';

import { ChartBox } from '../UI/ChartBox';

import { useSingleArtworkContext } from '/src/Contexts/SingleArtworkContext';
import { revealItemSx, RevealGroup } from '/src/common/motion';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';

type ChartDataType = {
  value: number;
  label: string;
};

const colors = [
  NewColors().primary,
  NewColors().alternativeColor,
  NewColors().primary,
  NewColors().alternativeColor,
  NewColors().primary,
];

export const ChartSection = () => {
  const { singleArtworkValuationData } = useSingleArtworkContext();
  const { isMobile } = useArtyContext();

  const generateColor = (value: string) => {
    if (value === 'Rapidly Growing' || value === 'Growing') return NewColors().alternativeColor;
    if (value === 'Stable') return NewColors().primary;
    if (value === 'Declining') return NewColors().invalid;
    return NewColors().textPrimary;
  };

  const xLabels = singleArtworkValuationData.artistPerformanceIndex?.interest_growth_data?.map(
    (item: ChartDataType) => {
      return item.label;
    },
  );

  const midCharData = singleArtworkValuationData.artistPerformanceIndex?.interest_growth_data?.map(
    (item: ChartDataType) => item.value,
  );

  return (
    <>
      <Box
        sx={{
          padding: isMobile ? '12px' : '16px',
          ...BoxShadowStyles,
          backgroundColor: NewColors().cardBackground,
          flexDirection: 'column',
          display: 'flex',
          width: '100%',
          mt: '24px',
        }}
      >
        <Box
          sx={{
            flexDirection: isMobile ? 'column' : 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '16px',
            display: 'flex',
            width: '100%',
          }}
        >
          <Box sx={{ width: isMobile ? '100%' : 'max-content', flexDirection: 'column', display: 'flex' }}>
            <Typography
              sx={{
                fontSize: isMobile ? 10 : 12,
              }}
              color={NewColors().textSecondary}
            >
              12-Month Rolling Average Price Index
            </Typography>
            <Typography
              sx={{
                fontSize: isMobile ? 12 : 22,
                fontWeight: 600,
              }}
              color={NewColors().alternativeColor}
            >
              Artist Market Performance Trend
            </Typography>
          </Box>

          <Box
            sx={{
              width: isMobile ? '100%' : 'max-content',
              flexDirection: 'column',
              display: 'flex',
            }}
          >
            <Typography
              sx={{
                textAlign: 'right',
                fontWeight: 600,
                fontSize: 10,
              }}
              color={NewColors().textSecondary}
            >
              YoY Growth
            </Typography>
            <Box
              sx={{
                justifyContent: isMobile ? 'flex-end' : '',
                alignItems: 'center',
                display: 'flex',
                gap: '8px',
              }}
            >
              <TrendUpIcon
                color={generateColor(
                  singleArtworkValuationData.artistPerformanceIndex?.interest_growth_label,
                )}
                size={isMobile ? 18 : 24}
              />
              <Typography
                color={generateColor(
                  singleArtworkValuationData.artistPerformanceIndex?.interest_growth_label,
                )}
                sx={{
                  fontSize: isMobile ? 16 : 22,
                  fontWeight: 600,
                }}
              >
                {singleArtworkValuationData.artistPerformanceIndex?.interest_growth_label}
              </Typography>
            </Box>
          </Box>
        </Box>

        <ChartBox height={280}>
          <Box sx={{ width: isMobile ? '100%' : '100%', marginLeft: '-24px' }}>
            <LineChart
              series={[
                {
                  color: NewColors().primary,
                  data: midCharData,
                  showMark: true,
                  area: false,
                  id: 'min1',
                },
              ]}
              sx={{
                '& .MuiLineElement-root': {
                  strokeWidth: 6,
                },
              }}
              xAxis={[{ scaleType: 'point', data: xLabels }]}
              grid={{ horizontal: true, vertical: false }}
              height={280}
            />
          </Box>
        </ChartBox>
      </Box>

      <RevealGroup
        sx={{
          justifyContent: isMobile ? 'space-around' : '',
          flexWrap: isMobile ? 'wrap' : '',
          gap: isMobile ? '12px' : '16px',
          display: 'flex',
          mt: '24px',
        }}
      >
        {singleArtworkValuationData.artistPerformanceIndex?.interest_growth_data?.map(
          (item: ChartDataType, index: number) => {
            return (
              <Box
                sx={{
                  width: isMobile
                    ? index === 0
                      ? '100%'
                      : '48%'
                    : `calc(100% / ${singleArtworkValuationData.artistPerformanceIndex?.interest_growth_data.length})`,
                  ...BoxShadowStyles,
                  ...revealItemSx(index),
                  backgroundColor: NewColors().cardBackground,
                  padding: isMobile ? '12px' : '16px',
                  flexDirection: 'column',
                  alignItems: 'center',
                  display: 'flex',
                  gap: '12px',
                }}
                key={item.label}
              >
                <Typography
                  sx={{
                    fontSize: isMobile ? 16 : 16,
                    fontWeight: 600,
                  }}
                  color={colors[index]}
                >
                  {item.label}
                </Typography>
                <Typography
                  sx={{
                    fontSize: isMobile ? 10 : 12,
                    fontWeight: 400,
                  }}
                  color={NewColors().textSecondary}
                >
                  {item.value}
                </Typography>
              </Box>
            );
          },
        )}
      </RevealGroup>

      <Box
        sx={{
          border: `1px solid ${NewColors().primary}`,
          backgroundColor: NewColors().primary + 10,
          padding: isMobile ? '12px' : '24px',
          borderRadius: '16px',
          display: 'flex',
          gap: '16px',
          mt: '24px',
        }}
      >
        <TrendUpIcon color={NewColors().textSecondary} size={20} />
        <Box sx={{ width: 'calc(100% - 24px)', flexDirection: 'column', display: 'flex', gap: '8px' }}>
          <Typography
            sx={{
              fontWeight: 700,
              fontSize: 14,
            }}
          >
            Market Trend Analysis
          </Typography>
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
              __html: singleArtworkValuationData.artistPerformanceIndex?.market_trend_analysis,
            }}
          />
        </Box>
      </Box>
    </>
  );
};
