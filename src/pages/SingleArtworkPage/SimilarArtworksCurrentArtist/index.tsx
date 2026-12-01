import { Typography, Box } from '@mui/material';

import { IsUnknownArtistBlock } from '../UI/IsUnknownArtistBlock';
import { RadarChartSection } from './RadarChartSection';
import { SectionHeader } from '../UI/SectionHeader';
import { ArtWorks } from './ArtWorks';

import { useSingleArtworkContext } from '/src/Contexts/SingleArtworkContext';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';

type Props = {
  isUnknownArtist: boolean;
};

export const SimilarArtworksCurrentArtist = ({ isUnknownArtist }: Props) => {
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
        description="Comparable Works From the Same Artist"
        title="8. Current Artist Similar Artworks"
      />
      {isUnknownArtist ? (
        <IsUnknownArtistBlock />
      ) : (
        <>
          <Box
            sx={{
              padding: isMobile ? '12px' : '12px 24px',
              gap: isMobile ? '16px' : '24px',
              justifyContent: 'flex-end',
              display: 'flex',
              width: '100%',
            }}
          >
            <Typography
              sx={{
                fontSize: isMobile ? 10 : 12,
                textAlign: 'right',
                width: '300px',
              }}
              color={NewColors().textSecondary}
            >
              Comparable prices shown reflect verified public sales and selected private transactions.
              Platform listings may differ due to commissions, guarantees, or unsold inventory.
            </Typography>
            <Box
              sx={{
                backgroundColor: NewColors().cardBackground,
                padding: isMobile ? '4px 8px' : '8px 16px',
                width: isMobile ? '75px' : '75px',
                ...BoxShadowStyles,
                flexDirection: 'column',
                alignItems: 'flex-end',
                display: 'flex',
              }}
            >
              <Typography
                sx={{
                  fontWeight: 700,
                  fontSize: 24,
                }}
              >
                {singleArtworkValuationData.similarArtworksSameArtist?.artworks?.length}
              </Typography>
              <Typography
                sx={{
                  fontWeight: 700,
                  fontSize: 12,
                }}
                color={NewColors().alternativeColor}
              >
                Works
              </Typography>
            </Box>
          </Box>
          <ArtWorks />
          <RadarChartSection />
        </>
      )}
    </Box>
  );
};
