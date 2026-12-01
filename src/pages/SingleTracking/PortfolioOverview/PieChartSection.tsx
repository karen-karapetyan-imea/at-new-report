import { Typography, Box } from '@mui/material';
import { PieChart } from '@mui/x-charts';
import React from 'react';

import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';

type Props = {
  assetAllocation: {
    percentOfPortfolio: number;
    style: string;
    value: number;
  }[];
};

const colors = [NewColors().alternativeColor, NewColors().invalid, NewColors().primary, NewColors().warning];

export const PieChartSection = ({ assetAllocation }: Props) => {
  const { isMobile } = useArtyContext();

  const chartData = assetAllocation.map((item, index) => {
    return {
      label: (
        <Box sx={{ justifyContent: 'space-between', display: 'flex', width: '136px' }}>
          <Typography
            sx={{
              fontSize: 8,
            }}
            component={'span'}
          >
            {item.style}
          </Typography>
          <Typography
            sx={{
              fontWeight: 500,
              fontSize: 8,
            }}
            component={'span'}
          >
            {item.percentOfPortfolio}%
          </Typography>
        </Box>
      ),
      color: colors[index],
      value: item.value,
    };
  });

  return (
    <Box
      sx={{
        width: '100%',
        ...BoxShadowStyles,
        backgroundColor: NewColors().cardBackground,
        height: isMobile ? '' : '250px',
        flexDirection: 'column',
        padding: '12px',
        display: 'flex',
        mt: '12px',
      }}
    >
      <Typography
        sx={{
          fontSize: 14,
        }}
        color={NewColors().textSecondary}
      >
        Asset Allocation
      </Typography>
      <PieChart
        sx={{
          '& .MuiChartsLegend-root': {
            mt: isMobile ? '16px' : '',
            flexWrap: 'wrap',
            display: 'flex',
            height: '50%',
          },
          flexDirection: isMobile ? 'column' : 'row',
          display: isMobile ? 'flex' : '',
          gap: isMobile ? '12px' : '48px',
          mt: isMobile ? '' : '-64px',
          ml: isMobile ? '16px' : '',
        }}
        series={[
          {
            faded: { additionalRadius: -30, innerRadius: 30, color: 'gray' },
            highlightScope: { highlight: 'item', fade: 'global' },
            innerRadius: isMobile ? 80 : 60,
            // @ts-ignore
            data: chartData,
          },
        ]}
        height={isMobile ? 220 : 180}
        width={isMobile ? 220 : 180}
      />
    </Box>
  );
};
