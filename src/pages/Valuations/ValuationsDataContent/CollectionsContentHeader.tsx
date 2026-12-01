import { Typography, Box } from '@mui/material';
import { format } from 'date-fns';

import { ValuationsDataType } from '../constants';

import { AnimatedNumber, ConfidenceBar, enterSx } from '/src/common/motion';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';

type Props = { valuationsData: ValuationsDataType };

export const CollectionsContentHeader = ({ valuationsData }: Props) => {
  const { isMobile } = useArtyContext();

  return (
    <Box
      sx={{
        flexWrap: isMobile ? 'wrap' : '',
        justifyContent: 'space-between',
        gap: isMobile ? '12px' : '16px',
        display: 'flex',
        width: '100%',
      }}
    >
      <Box
        sx={{
          ...enterSx('fadeUp', { index: 0 }),
          width: isMobile ? '48%' : '25%',
          justifyContent: 'flex-start',
          ...BoxShadowStyles,
          backgroundColor: NewColors().cardBackground,
          alignItems: 'flex-start',
          flexDirection: 'column',
          display: 'flex',
          padding: '12px',
          gap: '4px',
        }}
      >
        <Typography
          sx={{
            fontSize: isMobile ? 18 : 22,
            fontWeight: 600,
          }}
          color={NewColors().alternativeColor}
        >
          <AnimatedNumber value={Number(valuationsData.total) || 0} />
        </Typography>
        <Typography
          sx={{
            fontWeight: 400,
            fontSize: 12,
          }}
          color={NewColors().textSecondary}
        >
          Total Valuated
        </Typography>
      </Box>

      <Box
        sx={{
          ...enterSx('fadeUp', { index: 1 }),
          width: isMobile ? '48%' : '25%',
          justifyContent: 'flex-start',
          ...BoxShadowStyles,
          backgroundColor: NewColors().cardBackground,
          alignItems: 'flex-start',
          flexDirection: 'column',
          display: 'flex',
          padding: '12px',
          gap: '4px',
        }}
      >
        <Typography
          sx={{
            fontSize: isMobile ? 18 : 22,
            fontWeight: 600,
          }}
          color={NewColors().primary}
        >
          $<AnimatedNumber value={Number(valuationsData.totalValue) || 0} />
        </Typography>
        <Typography
          sx={{
            fontWeight: 400,
            fontSize: 12,
          }}
          color={NewColors().textSecondary}
        >
          Total Estimated Value
        </Typography>
      </Box>

      <Box
        sx={{
          ...enterSx('fadeUp', { index: 2 }),
          width: isMobile ? '48%' : '25%',
          justifyContent: 'flex-start',
          position: 'relative',
          overflow: 'hidden',
          ...BoxShadowStyles,
          backgroundColor: NewColors().cardBackground,
          alignItems: 'flex-start',
          flexDirection: 'column',
          display: 'flex',
          padding: '12px',
          gap: '4px',
        }}
      >
        <Typography
          sx={{
            fontSize: isMobile ? 18 : 22,
            fontWeight: 600,
          }}
          color={NewColors().textSecondary}
        >
          <AnimatedNumber value={Number(valuationsData.avgConfidence) || 0} />%
        </Typography>
        <Typography
          sx={{
            fontWeight: 400,
            fontSize: 12,
          }}
          color={NewColors().textSecondary}
        >
          Avg. Confidence
        </Typography>
        <ConfidenceBar percent={Number(valuationsData.avgConfidence) || 0} />
      </Box>

      <Box
        sx={{
          ...enterSx('fadeUp', { index: 3 }),
          width: isMobile ? '48%' : '25%',
          justifyContent: 'flex-start',
          ...BoxShadowStyles,
          backgroundColor: NewColors().cardBackground,
          alignItems: 'flex-start',
          flexDirection: 'column',
          display: 'flex',
          padding: '12px',
          gap: '4px',
        }}
      >
        <Typography
          sx={{
            fontSize: isMobile ? 18 : 22,
            fontWeight: 600,
          }}
          color={NewColors().textSecondary}
        >
          {format(new Date(valuationsData.latestValuationDate as string), 'MMMM dd, yyyy')}
        </Typography>
        <Typography
          sx={{
            fontWeight: 400,
            fontSize: 12,
          }}
          color={NewColors().textSecondary}
        >
          Latest Valuation
        </Typography>
      </Box>
    </Box>
  );
};
