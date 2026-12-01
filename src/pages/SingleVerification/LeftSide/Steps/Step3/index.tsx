import { Box } from '@mui/material';

import { OtherFilesSection } from './OtherFilesSection';
import { AddFileSection } from './AddFileSection';
import { AnythingElse } from './AnythingElse';
import { StepHeader } from '../StepHeader';

export const Step3 = () => {
  return (
    <Box sx={{ flexDirection: 'column', display: 'flex', width: '100%' }}>
      <StepHeader
        description="Add a record of the sale or a record of payment. Sending both helps our team match the sale faster."
        title="Add documents for your sale."
        stepInfo="STEP 3 OF 4 · DOCUMENTS"
      />
      <AddFileSection />
      <OtherFilesSection />
      <AnythingElse />
    </Box>
  );
};
