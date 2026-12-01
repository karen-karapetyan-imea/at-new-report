import { Typography, Button, Box } from '@mui/material';
import { SketchLogoIcon } from '@phosphor-icons/react';

import { SuggestionsSectionsHeader } from './SuggestionsSectionsHeader';
import { DoneTextItem } from './DoneTextItem';

import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';

const Texts = [
  'Specialist review for high-value artworks',
  'Deeper market and pricing analysis',
  'Attribution and provenance risk review',
  'Support for sale, acquisition, or holding decisions',
];

export const ExpertReview = () => {
  const { isMobile } = useArtyContext();

  return (
    <Box
      sx={{
        backgroundColor: NewColors().cardBackground,
        flexDirection: 'column',
        display: 'flex',
        padding: '12px',
        ...BoxShadowStyles,
      }}
    >
      <SuggestionsSectionsHeader
        icon={<SketchLogoIcon color={NewColors().alternativeColor} size={22} />}
        title="Expert Review for High-Value Works"
        color={NewColors().alternativeColor}
        description="PREMIUM"
      />
      <Typography
        sx={{
          textAlign: isMobile ? 'center' : 'left',
          fontSize: isMobile ? 12 : 16,
          fontWeight: 400,
        }}
        color={NewColors().textSecondary}
      >
        This artwork appears to be in a high-value price range and may require deeper specialist review before
        pricing, selling, acquiring, or making an investment decision. For works connected to established or
        blue-chip artists, ArtyTraders can escalate the case to a specialist review team for deeper market,
        attribution, provenance, and pricing analysis.
      </Typography>
      <Box sx={{ flexDirection: 'column', display: 'flex', gap: '8px', mt: '16px' }}>
        {Texts.map((text) => {
          return <DoneTextItem text={text} key={text} />;
        })}
      </Box>

      <Button
        sx={{ width: isMobile ? '100%' : 'max-content', mt: '16px' }}
        // startIcon={isLoading ? <CircularProgress color="inherit" size={20} /> : <AddIcon />}
        // disabled={isLoading || !name}
        // onClick={handleAddArtist}
        variant="contained"
        color="success"
        size="small"
        disabled
      >
        Send Request
      </Button>
    </Box>
  );
};
