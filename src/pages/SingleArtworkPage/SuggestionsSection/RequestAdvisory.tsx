import { CalendarBlankIcon, PhoneCallIcon } from '@phosphor-icons/react';
import { Typography, Button, Box } from '@mui/material';

import { SuggestionsSectionsHeader } from './SuggestionsSectionsHeader';
import { DoneTextItem } from './DoneTextItem';

import { useOrganizationContext } from '/src/Contexts/OrganizationContext';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { BoxShadowStyles, VIEWER } from '/src/constants';
import { NewColors } from '/src/globalStyles/colors';

const Texts = [
  'Human review of artwork situation',
  'Guidance on sale, hold, or repositioning strategy',
  'Support with pricing and private-market approach',
  'Help understanding valuation results',
  'Advisory support for collectors, artists, and owners',
];

export const RequestAdvisory = () => {
  const { isMobile } = useArtyContext();
  const { currentWorkspaceUserRole } = useOrganizationContext();

  const handleOpenCalendar = () => {
    window.open(
      'https://calendly.com/artytraders/explore-art-investment-opportunities',
      '_blank',
      'noreferrer',
    );
  };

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
        title="Request Advisory Support"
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
        Get personalized guidance from the ArtyTraders team on valuation, positioning, private sale strategy,
        or next steps for this artwork.
      </Typography>
      <Box sx={{ flexDirection: 'column', display: 'flex', gap: '8px', mt: '16px' }}>
        {Texts.map((text) => {
          return <DoneTextItem text={text} key={text} />;
        })}
      </Box>

      <Button
        sx={{ width: isMobile ? '100%' : 'max-content', mt: '16px' }}
        startIcon={<CalendarBlankIcon weight="bold" size={16} />}
        disabled={currentWorkspaceUserRole === VIEWER}
        onClick={handleOpenCalendar}
        variant="contained"
        size="small"
      >
        Book a Meeting
      </Button>
    </Box>
  );
};
