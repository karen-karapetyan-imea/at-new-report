import { useNavigate, useParams } from 'react-router-dom';
import { Typography, Button, Box } from '@mui/material';
import { ArrowRightIcon } from '@phosphor-icons/react';
import { LineChart } from '@mui/x-charts';

import { IsUnknownArtistBlock } from './UI/IsUnknownArtistBlock';
import { SectionHeader } from './UI/SectionHeader';
import { LiveChartMockData } from './constants';
import { ChartBox } from './UI/ChartBox';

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
  trackingSessionData: {
    isActive: boolean;
    id: string;
  } | null;
  isUnknownArtist: boolean;
};

export const LiveTracking = ({ trackingSessionData, isUnknownArtist }: Props) => {
  const { singleArtworkValuationData } = useSingleArtworkContext();
  const { isMobile } = useArtyContext();

  const { id } = useParams();

  const navigate = useNavigate();
  const data = trackingSessionData?.id
    ? (singleArtworkValuationData.pricePrediction?.chartData ?? [])
    : LiveChartMockData;

  const xLabels = data.map((item: ChartDataType) => {
    return item.label;
  });
  const objectiveCharData = data.map((item: ChartDataType) => item.optimal);
  const optimisticCharData = data.map((item: ChartDataType) => item.optimistic);
  const conservativeCharData = data.map((item: ChartDataType) => item.conservative);

  const handleGoToTrading = () => {
    navigate('/trading');
  };

  const handleGoToSingleTrading = () => {
    navigate(`/trading/tracking/${trackingSessionData?.id}?artworkId=${id}`);
  };

  return (
    <Box
      sx={{
        flexDirection: 'column',
        display: 'flex',
        ...BoxShadowStyles,
        backgroundColor: NewColors().mineBackground,
        width: isMobile ? '100%' : '50%',
      }}
    >
      <SectionHeader title="LiveTracking" />
      {isUnknownArtist ? (
        <IsUnknownArtistBlock />
      ) : trackingSessionData?.id ? (
        <Box sx={{ padding: isMobile ? '12px' : '24px', flexDirection: 'column', display: 'flex' }}>
          <ChartBox height={isMobile ? 280 : 300}>
            <Box sx={{ marginLeft: isMobile ? '-8px' : '-16px', width: '100%' }}>
              <LineChart
                series={[
                  {
                    color: NewColors().primary,
                    data: objectiveCharData,
                    label: 'Objective',
                    shape: 'circle',
                    showMark: true,
                    area: false,
                    id: 'min1',
                  },
                  {
                    color: NewColors().alternativeColor,
                    data: optimisticCharData,
                    label: 'Optimistic',
                    shape: 'circle',
                    showMark: true,
                    area: false,
                    id: 'min2',
                  },
                  {
                    color: NewColors().textSecondary,
                    data: conservativeCharData,
                    label: 'Conservative',
                    shape: 'circle',
                    showMark: true,
                    area: false,
                    id: 'min3',
                  },
                ]}
                xAxis={[{ scaleType: 'point', data: xLabels }]}
                grid={{ horizontal: true, vertical: true }}
                height={isMobile ? 280 : 300}
              />
            </Box>
          </ChartBox>
          <Box
            sx={{
              padding: isMobile ? '8px 12px' : '16px 20px',
              border: `1px solid ${NewColors().primary}`,
              backgroundColor: NewColors().primary + 10,
              borderRadius: '16px',
              width: '100%',
              mt: '8px',
            }}
          >
            <Typography
              sx={{
                fontSize: isMobile ? 8 : 12,
                fontWeight: 400,
              }}
              color={NewColors().textSecondary}
            >
              Unlock the full artwork performance history, including auction results, private market insights,
              and detailed tracking data in your Tracking Dashboard.
            </Typography>
          </Box>
          <Button
            startIcon={<ArrowRightIcon weight="bold" size={16} />}
            onClick={handleGoToSingleTrading}
            sx={{ mt: '16px' }}
            variant="contained"
            color="success"
            size="small"
          >
            View Tracking Dashboard
          </Button>
        </Box>
      ) : (
        <Box
          sx={{
            height: isMobile ? '340px' : '340px',
            justifyContent: 'center',
            flexDirection: 'column',
            alignItems: 'center',
            position: 'relative',
            overflow: 'hidden',
            maxWidth: '100%',
            display: 'flex',
          }}
        >
          <Typography
            sx={{
              fontWeight: 600,
              fontSize: 18,
              zIndex: 2,
            }}
          >
            No Active Tracking
          </Typography>
          <Typography
            sx={{
              width: isMobile ? '80%' : '50%',
              textAlign: 'center',
              zIndex: 2,
              mt: '8px',
            }}
            color={NewColors().textSecondary}
          >
            Start a live tracking session to monitor real-time price movements, auction comparable, and
            predictive signals for this artwork
          </Typography>
          <Button
            startIcon={<ArrowRightIcon weight="bold" size={16} />}
            sx={{ mt: '16px', zIndex: 2 }}
            onClick={handleGoToTrading}
            variant="contained"
            color="success"
            size="small"
          >
            View Tracking Dashboard
          </Button>

          <Box sx={{ position: 'absolute', width: '90%' }}>
            <Box
              sx={{
                backgroundColor: NewColors().borderColor + 50,
                position: 'absolute',
                borderRadius: '16px',
                height: '100%',
                width: '100%',
                zIndex: 1,
              }}
            ></Box>
            <ChartBox height={isMobile ? 280 : 300}>
              <LineChart
                series={[
                  {
                    color: NewColors().primary,
                    data: objectiveCharData,
                    label: 'Objective',
                    shape: 'circle',
                    showMark: true,
                    area: false,
                    id: 'min1',
                  },
                  {
                    color: NewColors().alternativeColor,
                    data: optimisticCharData,
                    label: 'Optimistic',
                    shape: 'circle',
                    showMark: true,
                    area: false,
                    id: 'min2',
                  },
                  {
                    color: NewColors().textSecondary,
                    data: conservativeCharData,
                    label: 'Conservative',
                    shape: 'circle',
                    showMark: true,
                    area: false,
                    id: 'min3',
                  },
                ]}
                xAxis={[{ scaleType: 'point', data: xLabels }]}
                grid={{ horizontal: true, vertical: true }}
                sx={{ opacity: '0.1', zIndex: -1 }}
                height={isMobile ? 280 : 300}
              />
            </ChartBox>
          </Box>
        </Box>
      )}
    </Box>
  );
};
