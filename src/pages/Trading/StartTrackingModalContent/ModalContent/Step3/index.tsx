import { Box } from '@mui/material';

import { useModalContentContext } from '../ModalContentContext';
import { ChooseCollection } from './ChooseCollection';
import { ChooseArtwork } from './ChooseArtwork';

export const Step3 = () => {
  const { trackingType } = useModalContentContext();

  return (
    <Box
      sx={{
        flexDirection: 'column',
        padding: '12px',
        display: 'flex',
      }}
    >
      {trackingType === 'ARTWORK' ? <ChooseArtwork /> : <ChooseCollection />}
    </Box>
  );
};
