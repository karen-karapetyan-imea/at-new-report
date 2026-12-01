import { LineChart } from '@mui/x-charts/LineChart';
import { Box } from '@mui/material';

import { getYearsArray } from '../../constants';

import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';

type Props = { chartData: object };

// const shapes = ['circle', 'square', 'diamond', 'cross', 'star', 'triangle', 'wye'];

export const ChartSection = ({ chartData }: Props) => {
  const { isMobile } = useArtyContext();

  // @ts-ignore
  const xLabels = getYearsArray(chartData.dateRange);
  // @ts-ignore
  const artworkHistoryChartData = chartData.leftSide.artworkHistoryChart.map(
    (item: { price: null | number }) => {
      return item.price;
    },
  );
  // @ts-ignore
  const comparableChartData = chartData.leftSide.comparableChart.map((item: { price: null | number }) => {
    return item.price;
  });
  // @ts-ignore
  const objectiveChartData = chartData.leftSide.objectiveChart.map((item: { price: null | number }) => {
    return item.price;
  });
  // @ts-ignore
  const midCharData = chartData.rightSide.predictiveChart.map((item: { mid: number }) => item.mid);
  // @ts-ignore
  const optimisticCharData = chartData.rightSide.predictiveChart.map(
    (item: { optimistic: number }) => item.optimistic,
  );
  // @ts-ignore
  const pessimisticCharData = chartData.rightSide.predictiveChart.map(
    (item: { pessimistic: number }) => item.pessimistic,
  );

  return (
    <Box
      sx={{
        '&>div': { marginLeft: isMobile ? '' : '-16px' },
        padding: '8px 4px 0px 0',
        width: '100%',
        ...BoxShadowStyles,
        backgroundColor: NewColors().cardBackground,
      }}
    >
      <LineChart
        series={[
          {
            valueFormatter: (value) => (value == null ? '?' : value.toString()),
            data: artworkHistoryChartData,
            color: NewColors().primary,
            label: 'History',
            shape: 'square',
            showMark: true,
            id: 'history',
            area: false,
          },
          {
            valueFormatter: (value) => (value == null ? '?' : value.toString()),
            color: NewColors().textSecondary,
            data: comparableChartData,
            label: 'Comparable',
            id: 'comparable',
            shape: 'diamond',
            showMark: true,
            area: false,
          },
          {
            valueFormatter: (value) => (value == null ? '?' : value.toString()),
            color: NewColors().borderColor,
            data: objectiveChartData,
            label: 'Objective',
            id: 'objective',
            shape: 'cross',
            showMark: true,
            area: false,
          },

          {
            valueFormatter: (value) => (value == null ? '?' : value.toString()),
            color: NewColors().invalid,
            data: midCharData,
            showMark: true,
            shape: 'star',
            label: 'Mid',
            area: false,
            id: 'mid',
          },
          {
            valueFormatter: (value) => (value == null ? '?' : value.toString()),
            data: optimisticCharData,
            label: 'Optimistic',
            shape: 'triangle',
            color: '#155DFC',
            id: 'optimistic',
            showMark: true,
            area: false,
          },
          {
            valueFormatter: (value) => (value == null ? '?' : value.toString()),
            color: NewColors().alternativeColor,
            data: pessimisticCharData,
            label: 'Pessimistic',
            id: 'pessimistic',
            showMark: true,
            shape: 'wye',
            area: false,
          },
        ]}
        sx={{
          '& .MuiChartsLegend-root': {
            ml: isMobile ? '32px' : '',
          },
        }}
        xAxis={[{ scaleType: 'point', data: xLabels }]}
        grid={{ horizontal: false, vertical: false }}
        height={isMobile ? 500 : 613}
      />
    </Box>
  );
};
