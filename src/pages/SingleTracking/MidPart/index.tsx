import { CircularProgress, Typography, Box } from '@mui/material';

import { CollectionItemType } from '../../Collections/constants';
import { NoEvaluatedArtworks } from './NoEvaluatedArtworks';
import { TrackingSessionTopDataType } from '../constants';
import { NoArtworks } from './NoArtworks';
import { ChartPart } from './ChartPart';
import { TopPart } from './TopPart';

import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';

type Props = {
  trackingSessionTopData: null | TrackingSessionTopDataType;
  singleCollection: CollectionItemType | null;
  trackingSessionCenterData: object;
  isLoadingTrackingSession: boolean;
  selectedArtworkId: string;
  isArtworkTrack: boolean;
};

export const MidPart = ({
  trackingSessionCenterData,
  isLoadingTrackingSession,
  trackingSessionTopData,
  selectedArtworkId,
  singleCollection,
  isArtworkTrack,
}: Props) => {
  return (
    <Box sx={{ width: '100%' }}>
      {isLoadingTrackingSession ? (
        <Box
          sx={{
            justifyContent: 'center',
            flexDirection: 'column',
            alignItems: 'center',
            height: '514px',
            display: 'flex',
            gap: '6px',
            ...BoxShadowStyles,
            width: '100%',
          }}
        >
          <CircularProgress size={36} />
          <Typography color={NewColors().primary}>Loading Data</Typography>
        </Box>
      ) : !singleCollection?.artworks.length && !isArtworkTrack ? (
        <NoArtworks />
      ) : !singleCollection?.artworks.some((artwork) => artwork.valuationStatus === 'APPROVED') &&
        !isArtworkTrack ? (
        <NoEvaluatedArtworks />
      ) : (
        <>
          <TopPart trackingSessionTopData={trackingSessionTopData} />
          {/* @ts-ignore */}
          <ChartPart
            trackingSessionCenterData={trackingSessionCenterData}
            selectedArtworkId={selectedArtworkId}
          />
        </>
      )}
    </Box>
  );
};
