import { Typography, Box } from '@mui/material';

import { CollectionItemType } from '../../Collections/constants';
import { ImagesSection } from './ImagesSection';
import { InfoSection } from './InfoSection';

import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';

type Props = {
  setSelectedArtworkId: React.Dispatch<React.SetStateAction<string>>;
  setReloadPage: React.Dispatch<React.SetStateAction<boolean>>;
  singleCollection: CollectionItemType | null;
  isLoadingTrackingSession: boolean;
  selectedArtworkId: string;
};

export const LeftSide = ({
  isLoadingTrackingSession,
  setSelectedArtworkId,
  selectedArtworkId,
  singleCollection,
  setReloadPage,
}: Props) => {
  return (
    <Box sx={{ ...BoxShadowStyles, overflow: 'hidden', padding: '12px', width: '100%' }}>
      <InfoSection singleCollection={singleCollection} />
      <ImagesSection
        isLoadingTrackingSession={isLoadingTrackingSession}
        setSelectedArtworkId={setSelectedArtworkId}
        selectedArtworkId={selectedArtworkId}
        singleCollection={singleCollection}
        setReloadPage={setReloadPage}
      />
      <Box
        sx={{
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingTop: '12px',
          display: 'flex',
        }}
      >
        <Typography
          sx={{
            fontWeight: 400,
            fontSize: 14,
          }}
          color={NewColors().textSecondary}
        >
          Total Artworks
        </Typography>
        <Typography
          sx={{
            fontWeight: 600,
            fontSize: 14,
          }}
          color={NewColors().alternativeColor}
        >
          {singleCollection?.artworks.length}
        </Typography>
      </Box>
    </Box>
  );
};
