import { Typography, Box } from '@mui/material';

import { ComparableAnalysisSummary } from './ComparableAnalysisSummary';
import { IsUnknownArtistBlock } from '../UI/IsUnknownArtistBlock';
import { SectionHeader } from '../UI/SectionHeader';
import { ChartSection } from './ChartSection';
import { ArtWorks } from './ArtWorks';

import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';

type Props = {
  isUnknownArtist: boolean;
};

export const SimilarArtistsArtworks = ({ isUnknownArtist }: Props) => {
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
        description="Comparable Analysis · Price Distribution"
        title="12. Similar Artists Artworks"
      />
      {isUnknownArtist ? (
        <IsUnknownArtistBlock />
      ) : (
        <>
          <ChartSection />
          <Box sx={{ padding: isMobile ? '12px' : '24px' }}>
            <Typography
              sx={{
                fontWeight: 600,
                fontSize: 18,
              }}
            >
              Similar Artist’s Artworks
            </Typography>
            <ArtWorks />
          </Box>
          <ComparableAnalysisSummary />
        </>
      )}
    </Box>
  );
};
