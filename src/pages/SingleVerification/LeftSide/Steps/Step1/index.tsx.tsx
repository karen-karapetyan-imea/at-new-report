import { Divider, Box } from '@mui/material';

import { ArtworkIdentification } from './ArtworkIdentification';
import { UploadArtworkSection } from './UploadArtworkSection';
import { AboutArtwork } from './AboutArtwork';
import { StepHeader } from '../StepHeader';

import { NewColors } from '/src/globalStyles/colors';

export const Step1 = () => {
  return (
    <Box sx={{ flexDirection: 'column', display: 'flex', width: '100%' }}>
      <StepHeader
        description="Add a photo and the details of the artwork for this verification."
        title="Upload the artwork you sold."
        stepInfo="STEP 1 OF 4 · ARTWORK"
      />
      <UploadArtworkSection />
      <Divider sx={{ borderColor: NewColors().dividerColor, marginY: '24px' }} variant="middle" />
      <AboutArtwork />
      <ArtworkIdentification />
    </Box>
  );
};
