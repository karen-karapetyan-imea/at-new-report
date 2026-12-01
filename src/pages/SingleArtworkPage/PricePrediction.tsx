import { LineChart } from '@mui/x-charts/LineChart';
import { Typography, Box } from '@mui/material';

import { IsUnknownArtistBlock } from './UI/IsUnknownArtistBlock';
import { SectionHeader } from './UI/SectionHeader';
import { ChartBox } from './UI/ChartBox';

import { AnimatedNumber, revealItemSx, RevealGroup } from '/src/common/motion';
import { useSingleArtworkContext } from '/src/Contexts/SingleArtworkContext';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';

type ChartDataType = {
  conservative: number;
  optimistic: number;
  optimal: number;
  label: string;
  year: number;
};

type Props = {
  isUnknownArtist: boolean;
};

export const PricePrediction = ({ isUnknownArtist }: Props) => {
  const { singleArtworkValuationData } = useSingleArtworkContext();
  const { isMobile } = useArtyContext();

  const xLabels = singleArtworkValuationData.pricePrediction?.chartData.map((item: ChartDataType) => {
    return item.label;
  });

  const objectiveCharData = singleArtworkValuationData.pricePrediction?.chartData.map(
    (item: ChartDataType) => item.optimal,
  );
  const optimisticCharData = singleArtworkValuationData.pricePrediction?.chartData.map(
    (item: ChartDataType) => item.optimistic,
  );
  const conservativeCharData = singleArtworkValuationData.pricePrediction?.chartData.map(
    (item: ChartDataType) => item.conservative,
  );

  return (
    <Box
      sx={{
        backgroundColor: NewColors().mineBackground,
        ...BoxShadowStyles,
        flexDirection: 'column',
        display: 'flex',
        width: '100%',
      }}
    >
      <SectionHeader description="Future Price Trajectory Analysis" title="10. Price Prediction" />
      {isUnknownArtist ? (
        <IsUnknownArtistBlock />
      ) : (
        <>
          <Box
            sx={{
              padding: isMobile ? '12px' : '24px',
              flexDirection: 'column',
              display: 'flex',
              width: '100%',
            }}
          >
            <Box
              sx={{
                padding: isMobile ? '12px' : '24px',
                ...BoxShadowStyles,
                backgroundColor: NewColors().cardBackground,
                flexDirection: 'column',
                display: 'flex',
                width: '100%',
              }}
            >
              <Typography
                sx={{
                  fontWeight: isMobile ? 600 : 600,
                  fontSize: isMobile ? 14 : 16,
                }}
                color={NewColors().alternativeColor}
              >
                10-YEAR PRICE FORECAST
              </Typography>
              <Typography
                sx={{
                  fontSize: isMobile ? 10 : 12,
                }}
                color={NewColors().textSecondary}
              >
                AI-Powered Predictive Analysis
              </Typography>

              <ChartBox height={280}>
                <Box sx={{ '&>div': { marginLeft: isMobile ? '-24px' : '' }, width: '100%' }}>
                  <LineChart
                    series={[
                      {
                        color: NewColors().primary,
                        data: objectiveCharData,
                        label: 'Objective',
                        showMark: false,
                        area: false,
                        id: 'min1',
                      },
                      {
                        color: NewColors().alternativeColor,
                        data: optimisticCharData,
                        label: 'Optimistic',
                        showMark: false,
                        area: false,
                        id: 'min2',
                      },
                      {
                        color: NewColors().textSecondary,
                        data: conservativeCharData,
                        label: 'Conservative',
                        showMark: false,
                        area: false,
                        id: 'min3',
                      },
                    ]}
                    xAxis={[{ scaleType: 'point', data: xLabels }]}
                    grid={{ horizontal: true, vertical: false }}
                    height={280}
                  />
                </Box>
              </ChartBox>
            </Box>

            <RevealGroup
              sx={{
                flexDirection: isMobile ? 'column' : 'row',
                paddingTop: isMobile ? '12px' : '24px',
                justifyContent: 'space-between',
                gap: isMobile ? '12px' : '24px',
                display: 'flex',
                width: '100%',
              }}
            >
              <Box
                sx={{
                  width: isMobile ? '100%' : '33%',
                  ...BoxShadowStyles,
                  ...revealItemSx(0),
                  backgroundColor: NewColors().cardBackground,
                  justifyContent: 'center',
                  flexDirection: 'column',
                  alignItems: 'center',
                  display: 'flex',
                  height: '88px',
                }}
              >
                <Typography
                  sx={{
                    fontWeight: 700,
                    fontSize: 24,
                  }}
                  color={NewColors().alternativeColor}
                >
                  $
                  <AnimatedNumber
                    value={Number(singleArtworkValuationData.pricePrediction?.highlights?.now?.price)}
                  />
                </Typography>
                <Typography
                  sx={{
                    fontWeight: 500,
                    fontSize: 14,
                  }}
                  color={NewColors().textSecondary}
                >
                  Now
                </Typography>
              </Box>

              <Box
                sx={{
                  width: isMobile ? '100%' : '33%',
                  ...BoxShadowStyles,
                  ...revealItemSx(1),
                  backgroundColor: NewColors().cardBackground,
                  justifyContent: 'center',
                  flexDirection: 'column',
                  alignItems: 'center',
                  display: 'flex',
                  height: '88px',
                }}
              >
                <Typography
                  sx={{
                    fontWeight: 700,
                    fontSize: 24,
                  }}
                  color={NewColors().primary}
                >
                  $
                  <AnimatedNumber
                    value={Number(singleArtworkValuationData.pricePrediction?.highlights?.plus2Years?.price)}
                  />
                </Typography>
                <Typography
                  sx={{
                    fontWeight: 500,
                    fontSize: 14,
                  }}
                  color={NewColors().textSecondary}
                >
                  +2 Years
                </Typography>
              </Box>

              <Box
                sx={{
                  width: isMobile ? '100%' : '33%',
                  ...BoxShadowStyles,
                  ...revealItemSx(2),
                  backgroundColor: NewColors().cardBackground,
                  justifyContent: 'center',
                  flexDirection: 'column',
                  alignItems: 'center',
                  display: 'flex',
                  height: '88px',
                }}
              >
                <Typography
                  sx={{
                    fontWeight: 700,
                    fontSize: 24,
                  }}
                  color={NewColors().alternativeColor}
                >
                  $
                  <AnimatedNumber
                    value={Number(singleArtworkValuationData.pricePrediction?.highlights?.plus3Years?.price)}
                  />
                </Typography>
                <Typography
                  sx={{
                    fontWeight: 500,
                    fontSize: 14,
                  }}
                  color={NewColors().textSecondary}
                >
                  +3 Years
                </Typography>
              </Box>
            </RevealGroup>
          </Box>
          <Typography
            sx={{
              mb: isMobile ? '12px' : '24px',
              fontSize: isMobile ? 12 : 14,
              textAlign: 'center',
              paddingX: '8px',
            }}
            color={NewColors().textSecondary}
          >
            AI-powered price trajectory based on market trends and artist performance
          </Typography>
        </>
      )}
    </Box>
  );
};
