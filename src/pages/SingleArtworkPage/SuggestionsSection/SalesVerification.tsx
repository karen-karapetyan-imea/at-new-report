import { CheckCircleIcon, ArrowRightIcon } from '@phosphor-icons/react';
import { Typography, Button, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';

import { SuggestionsSectionsHeader } from './SuggestionsSectionsHeader';
import { DoneTextItem } from './DoneTextItem';

import { useOrganizationContext } from '/src/Contexts/OrganizationContext';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { BoxShadowStyles, VIEWER } from '/src/constants';
import { NewColors } from '/src/globalStyles/colors';

const Texts = [
  'Verify previous artwork sales',
  'Receive a Digital Verification ID',
  'Get a sales verification certificate',
  'Build stronger artist reputation',
  'Increase collector and buyer confidence',
  'Support future valuations and resale positioning',
];

export const SalesVerification = () => {
  const navigate = useNavigate();

  const { isMobile } = useArtyContext();
  const { currentWorkspaceUserRole } = useOrganizationContext();

  const handelNavigateVerifications = () => {
    navigate('/verifications');
  };

  const handleOpenArtyTraders = () => {
    window.open('https://artytraders.com/verification/', '_blank', 'noreferrer');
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
        icon={<CheckCircleIcon color={NewColors().alternativeColor} size={22} />}
        title="Sales Verification & Artist Reputation"
        color={NewColors().alternativeColor}
        description="STRONGLY RECOMMENDED"
      />
      <Typography
        sx={{
          textAlign: isMobile ? 'center' : 'left',
          fontSize: isMobile ? 12 : 16,
          fontWeight: 400,
        }}
        color={NewColors().textSecondary}
      >
        Strengthen your artist reputation by submitting previous artwork sales for ArtyTraders verification.
        Verified past sales help build trust around the artist's market activity — each verified sale can
        receive a Digital Verification ID and certificate.
      </Typography>
      <Box sx={{ flexDirection: 'column', display: 'flex', gap: '8px', mt: '16px' }}>
        {Texts.map((text) => {
          return <DoneTextItem text={text} key={text} />;
        })}
      </Box>

      <Box sx={{ flexDirection: isMobile ? 'column' : 'row', display: 'flex', gap: '12px', mt: '16px' }}>
        <Button
          endIcon={<ArrowRightIcon weight="bold" size={16} />}
          sx={{ width: isMobile ? '100%' : 'max-content' }}
          disabled={currentWorkspaceUserRole === VIEWER}
          onClick={handelNavigateVerifications}
          variant="contained"
          color="success"
          size="small"
        >
          Submit for Verification
        </Button>
        <Button
          endIcon={<ArrowRightIcon weight="bold" size={16} />}
          sx={{ width: isMobile ? '100%' : 'max-content' }}
          onClick={handleOpenArtyTraders}
          variant="contained"
          color="secondary"
          size="small"
        >
          Learn More
        </Button>
      </Box>
    </Box>
  );
};
