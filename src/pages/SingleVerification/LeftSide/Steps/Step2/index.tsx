import { Box } from '@mui/material';

import { StepHeader } from '../StepHeader';
import { BottomPart } from './BottomPart';
import { TopPart } from './TopPart';

export const Step2 = () => {
  return (
    <Box sx={{ flexDirection: 'column', display: 'flex', width: '100%' }}>
      <StepHeader
        description="We verify that the sale was completed and the price that was paid."
        stepInfo="STEP 2 OF 4 · SALE DETAILS"
        title="Tell us about the sale."
      />
      <TopPart />
      <BottomPart />
    </Box>
  );
};
