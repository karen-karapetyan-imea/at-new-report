import { SetStateAction, Dispatch } from 'react';
import { AnimatePresence } from 'motion/react';
import { Box } from '@mui/material';

import { TrackingCard } from './TrackingCard';
import { TrackingDataType } from '..';

import { AnimatedGridItem } from '/src/common/motion';

type Props = {
  setReloadPage: Dispatch<SetStateAction<boolean>>;
  trackingsData: [] | TrackingDataType[];
};

export const AllTrackings = ({ trackingsData, setReloadPage }: Props) => {
  return (
    <Box
      sx={{
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gridAutoRows: '1fr',
        columnGap: '24px',
        display: 'grid',
        padding: '12px',
        rowGap: '24px',
        width: '100%',
        gap: '16px',
        pb: '16px',
      }}
    >
      <AnimatePresence mode="popLayout">
        {trackingsData.map((tracking, index) => {
          return (
            <AnimatedGridItem key={tracking.id} index={index}>
              <TrackingCard setReloadPage={setReloadPage} tracking={tracking} />
            </AnimatedGridItem>
          );
        })}
      </AnimatePresence>
    </Box>
  );
};
