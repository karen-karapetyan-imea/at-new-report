import { CalendarBlankIcon, ArrowRightIcon } from '@phosphor-icons/react';
import { Typography, Button, Box } from '@mui/material';
import { useState } from 'react';

import { SuggestionsSectionsHeader } from './SuggestionsSectionsHeader';
import { RequestModalContent } from './RequestModalContent';
import { DoneTextItem } from './DoneTextItem';

import { CommonModal } from '/src/common/components/UI-Components/CommonModal';
import { useOrganizationContext } from '/src/Contexts/OrganizationContext';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { BoxShadowStyles, VIEWER } from '/src/constants';
import { NewColors } from '/src/globalStyles/colors';

const Texts = [
  'Review artwork sale readiness',
  'Improve presentation for potential buyers',
  'Prepare artwork information for private-market interest',
  'Support future listing or acquisition requests',
  'Help position the artwork for serious collectors',
];

export const ArtyTradersMarketplace = () => {
  const [openModal, setOpenModal] = useState(false);

  const { isMobile } = useArtyContext();
  const { currentWorkspaceUserRole } = useOrganizationContext();

  const handleOpenRequestModal = () => {
    setOpenModal(true);
  };

  const handleOpenCalendar = () => {
    window.open(
      'https://calendly.com/artytraders/explore-art-investment-opportunities',
      '_blank',
      'noreferrer',
    );
    setOpenModal(false);
  };

  return (
    <>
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
          icon={<ArrowRightIcon color={NewColors().warning} size={22} />}
          title="List on ArtyTraders Marketplace"
          color={NewColors().warning}
          description="RECOMMENDED"
        />
        <Typography
          sx={{
            textAlign: isMobile ? 'center' : 'left',
            fontSize: isMobile ? 12 : 16,
            fontWeight: 400,
          }}
          color={NewColors().textSecondary}
        >
          If you are planning to sell this artwork, ArtyTraders can help prepare it for private-market
          presentation and buyer discovery.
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
            onClick={handleOpenRequestModal}
            variant="contained"
            color="warning"
            size="small"
          >
            List This Artwork
          </Button>
          <Button
            startIcon={<CalendarBlankIcon weight="bold" size={16} />}
            sx={{ width: isMobile ? '100%' : 'max-content' }}
            disabled={currentWorkspaceUserRole === VIEWER}
            onClick={handleOpenCalendar}
            variant="contained"
            color="secondary"
            size="small"
          >
            Book Advisory Call
          </Button>
        </Box>
      </Box>
      <CommonModal
        modalContent={<RequestModalContent setOpenModal={setOpenModal} />}
        setOpenModal={setOpenModal}
        open={openModal}
        padding="12px"
        width="650px"
      />
    </>
  );
};
