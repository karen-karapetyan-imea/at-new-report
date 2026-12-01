import { Box } from '@mui/material';

import { DocumentsSection } from './DocumentsSection';
import { ArtworkSection } from './ArtworkSection';
import { SaleSection } from './SaleSection';

import { NewColors } from '/src/globalStyles/colors';

export const VerificationReview = () => {
  return (
    <Box
      sx={{
        backgroundColor: NewColors().cardBackground + 50,
        border: `1px solid #6b728038`,
        borderRadius: '16px',
        padding: '12px',
        mt: '16px',
      }}
    >
      <ArtworkSection />
      <SaleSection />
      <DocumentsSection />
    </Box>
  );
};
