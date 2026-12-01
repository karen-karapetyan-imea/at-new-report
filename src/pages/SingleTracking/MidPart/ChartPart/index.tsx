import { Typography, Box } from '@mui/material';

import { ImageInfoSection } from './ImageInfoSection';
import { Chart } from './Chart';

import { BoxShadowStyles } from '/src/constants';

type Props = {
  trackingSessionCenterData: object;
  selectedArtworkId: string;
};

export const ChartPart = ({ trackingSessionCenterData, selectedArtworkId }: Props) => {
  return (
    <Box
      sx={{
        flexDirection: 'column',
        padding: '12px',
        display: 'flex',
        width: '100%',
        mt: '12px',
        ...BoxShadowStyles,
        gap: '12px',
      }}
    >
      <Typography
        sx={{
          fontWeight: 500,
          fontSize: 16,
        }}
      >
        Price Chart
      </Typography>
      {/* @ts-ignore */}
      <ImageInfoSection trackingSessionCenterData={trackingSessionCenterData} />
      {/* @ts-ignore */}
      <Chart data={trackingSessionCenterData.chart.chartData} selectedArtworkId={selectedArtworkId} />
    </Box>
  );
};
