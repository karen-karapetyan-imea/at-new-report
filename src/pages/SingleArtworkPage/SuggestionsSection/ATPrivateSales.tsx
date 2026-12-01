import { Typography, Button, Box } from '@mui/material';
import { PhoneCallIcon } from '@phosphor-icons/react';

import { SuggestionsSectionsHeader } from './SuggestionsSectionsHeader';
import { DoneTextItem } from './DoneTextItem';

import { useOrganizationContext } from '/src/Contexts/OrganizationContext';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { BoxShadowStyles, VIEWER } from '/src/constants';
import { NewColors } from '/src/globalStyles/colors';

const Texts = [
  'Submit the artwork for private sales review',
  'Explore potential buyer interest',
  "Access ArtyTraders' private collector and advisor network",
  'Keep the artwork off public marketplaces if preferred',
  'Receive support with pricing and positioning',
  'Prepare the artwork for future private sale opportunities',
];

export const ATPrivateSales = () => {
  const { isMobile } = useArtyContext();
  const { currentWorkspaceUserRole } = useOrganizationContext();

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
        icon={<PhoneCallIcon color={NewColors().primary} size={22} />}
        title="Add to AT Private Sales Network"
        description="REQUEST-BASED"
        color={NewColors().primary}
      />
      <Typography
        sx={{
          textAlign: isMobile ? 'center' : 'left',
          fontSize: isMobile ? 12 : 16,
          fontWeight: 400,
        }}
        color={NewColors().textSecondary}
      >
        Submit this artwork for review by the ArtyTraders team to explore potential private sales
        opportunities. If approved, the artwork may be introduced to relevant collectors, advisors, galleries,
        or private buyers through the ArtyTraders Private Sales Network. This is useful if you want to test
        buyer interest, explore resale potential, or prepare the artwork for a private-market opportunity
        without immediately listing it publicly.
      </Typography>
      <Box sx={{ flexDirection: 'column', display: 'flex', gap: '8px', mt: '16px' }}>
        {Texts.map((text) => {
          return <DoneTextItem text={text} key={text} />;
        })}
      </Box>

      <Button
        sx={{ width: isMobile ? '100%' : 'max-content', mt: '16px' }}
        // disabled={currentWorkspaceUserRole === VIEWER}
        // startIcon={isLoading ? <CircularProgress color="inherit" size={20} /> : <AddIcon />}
        // disabled={isLoading || !name}
        // onClick={handleAddArtist}
        variant="contained"
        size="small"
        disabled
      >
        Request Private Sales Review
      </Button>
    </Box>
  );
};
