import { Typography, Box } from '@mui/material';

import { CollectionsDataType } from '../constants';

import { AnimatedNumber, enterSx } from '/src/common/motion';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';

type Props = { collectionsData: CollectionsDataType };

export const CollectionsContentHeader = ({ collectionsData }: Props) => {
  const { isMobile } = useArtyContext();

  return (
    <Box
      sx={{
        flexWrap: isMobile ? 'wrap' : '',
        justifyContent: 'space-between',
        display: 'flex',
        width: '100%',
        gap: '12px',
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
            fontSize: isMobile ? 20 : 22,
            fontWeight: 600,
          }}
        >
          <AnimatedNumber value={Number(collectionsData.totalCollections)} />
        </Typography>
        <Typography
          sx={{
            fontWeight: 400,
            fontSize: 12,
          }}
          color={NewColors().textSecondary}
        >
          Total Collections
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
            fontSize: isMobile ? 20 : 22,
            fontWeight: 600,
          }}
        >
          <AnimatedNumber value={Number(collectionsData.totalArtworks)} />
        </Typography>
        <Typography
          sx={{
            fontWeight: 400,
            fontSize: 12,
          }}
          color={NewColors().textSecondary}
        >
          Total Artworks
        </Typography>
      </Box>

      <Box
        sx={{
          ...enterSx('fadeUp', { index: 2 }),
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
            fontSize: isMobile ? 20 : 22,
            fontWeight: 600,
          }}
          color={NewColors().alternativeColor}
        >
          $<AnimatedNumber value={Number(collectionsData.totalValue) || 0} />
        </Typography>
        <Typography
          sx={{
            fontWeight: 400,
            fontSize: 12,
          }}
          color={NewColors().textSecondary}
        >
          Total Value
        </Typography>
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
            fontSize: isMobile ? 20 : 22,
            fontWeight: 600,
          }}
          color={NewColors().alternativeColor}
        >
          $<AnimatedNumber value={Number(collectionsData.avgPerCollectionValue) || 0} />
        </Typography>
        <Typography
          sx={{
            fontWeight: 400,
            fontSize: 12,
          }}
          color={NewColors().textSecondary}
        >
          Avg per Collection
        </Typography>
      </Box>
    </Box>
  );
};
