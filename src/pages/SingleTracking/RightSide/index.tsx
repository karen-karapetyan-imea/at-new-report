import { CircularProgress, Typography, Box } from '@mui/material';

import { TrackingSessionRightSideDataType, InstitutionalResearchDataType } from '../constants';
import { ArtistMarketSection } from './ArtistMarketSection';
import { NoArtistData } from './NoArtistData';

import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';

type Props = {
  trackingSessionRightSideData: null | TrackingSessionRightSideDataType;
  institutionalResearch: InstitutionalResearchDataType | undefined;
  isLoadingTrackingSession: boolean;
};

export const RightSide = ({
  trackingSessionRightSideData,
  isLoadingTrackingSession,
  institutionalResearch,
}: Props) => {
  return (
    <Box sx={{ width: '100%', ...BoxShadowStyles, overflow: 'hidden', height: '100%' }}>
      {isLoadingTrackingSession ? (
        <Box
          sx={{
            justifyContent: 'center',
            flexDirection: 'column',
            alignItems: 'center',
            height: '514px',
            display: 'flex',
            width: '100%',
            gap: '6px',
          }}
        >
          <CircularProgress size={36} />
          <Typography color={NewColors().primary}>Loading Data</Typography>
        </Box>
      ) : trackingSessionRightSideData ? (
        <ArtistMarketSection
          trackingSessionRightSideData={trackingSessionRightSideData}
          institutionalResearch={institutionalResearch}
        />
      ) : (
        <NoArtistData />
      )}
    </Box>
  );
};
