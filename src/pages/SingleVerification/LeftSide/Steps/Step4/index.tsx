import { Box } from '@mui/material';

import { YourCertificateSection } from './YourCertificateSection';
import { WhatHappensNextSection } from './WhatHappensNextSection';
import { VerificationReview } from './VerificationReview';
import { StepHeader } from '../StepHeader';

export const Step4 = () => {
  return (
    <Box sx={{ flexDirection: 'column', display: 'flex', width: '100%' }}>
      <StepHeader
        description="Review your details and choose what your certificate shows once it’s approved."
        title="Check everything, then send."
        stepInfo="STEP 4 OF 4 · REVIEW"
      />
      <VerificationReview />
      <YourCertificateSection />
      <WhatHappensNextSection />
    </Box>
  );
};
