import { Box } from '@mui/material';

import { IsUnknownArtistBlock } from '../UI/IsUnknownArtistBlock';
import { MarketPerformance } from './MarketPerformance';
import { SectionHeader } from '../UI/SectionHeader';
import { BlocksSection } from './BlocksSection';
import { ChartSection } from './ChartSection';

import { useSingleArtworkContext } from '/src/Contexts/SingleArtworkContext';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';

type Props = {
  isUnknownArtist: boolean;
};

export const ArtistArtworkIndex = ({ isUnknownArtist }: Props) => {
  const { singleArtworkValuationData } = useSingleArtworkContext();
  const { isMobile } = useArtyContext();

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
      <SectionHeader
        description={`${singleArtworkValuationData.artist.toUpperCase()} Market Performance Tracking`}
        title="11. Artist Performance Index (API)"
      />
      {isUnknownArtist ? (
        <IsUnknownArtistBlock />
      ) : (
        <Box sx={{ padding: isMobile ? '12px' : '12px 24px 24px 24px' }}>
          <BlocksSection />
          <ChartSection />
          <MarketPerformance />
        </Box>
      )}
    </Box>
  );
};
