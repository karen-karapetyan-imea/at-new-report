import { CurrencyDollarIcon, LockSimpleIcon } from '@phosphor-icons/react';
import { SetStateAction, Dispatch, useState } from 'react';
import { Typography, Button, Box } from '@mui/material';

import { ProValuationUnlockModal } from '../UnlockYourValuation/ProValuationSection/ProValuationUnlockModal';
import { SuggestionsSectionsHeader } from './SuggestionsSectionsHeader';
import { DoneTextItem } from './DoneTextItem';

import { CommonModal } from '/src/common/components/UI-Components/CommonModal';
import { useOrganizationContext } from '/src/Contexts/OrganizationContext';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { BoxShadowStyles, VIEWER } from '/src/constants';
import { NewColors } from '/src/globalStyles/colors';

const Texts = [
  'Full artwork valuation analysis',
  'Comparable artwork and artist market references',
  'Price range and confidence indicators',
  'Stronger data for pricing and sales decisions',
  "Better understanding of the artwork's current market position",
];

type Props = {
  setIsProcessing: Dispatch<SetStateAction<boolean>>;
  isBasicValuation?: boolean;
};

export const UnlockValuation = ({ isBasicValuation, setIsProcessing }: Props) => {
  const [openModal, setOpenModal] = useState(false);

  const { isMobile } = useArtyContext();
  const { currentWorkspaceUserRole } = useOrganizationContext();

  const handleOpenModal = () => {
    setOpenModal(true);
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
          icon={<LockSimpleIcon color={NewColors().primary} size={22} />}
          title="Unlock Full Valuation Report"
          description="STRONGLY RECOMMENDED"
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
          Get a deeper AI-powered valuation report with comparable artworks, market signals, price
          positioning, and advanced recommendation insights.
        </Typography>
        <Box sx={{ flexDirection: 'column', display: 'flex', gap: '8px', mt: '16px' }}>
          {Texts.map((text) => {
            return <DoneTextItem text={text} key={text} />;
          })}
        </Box>

        <Button
          sx={{ width: isMobile ? '100%' : 'max-content', mt: '16px' }}
          startIcon={<CurrencyDollarIcon weight="bold" size={16} />}
          disabled={currentWorkspaceUserRole === VIEWER}
          onClick={handleOpenModal}
          variant="contained"
          size="small"
        >
          Unlock Full Valuation
        </Button>
      </Box>
      <CommonModal
        modalContent={
          <ProValuationUnlockModal
            isBasicValuation={isBasicValuation}
            setIsProcessing={setIsProcessing}
            setOpenModal={setOpenModal}
          />
        }
        setOpenModal={setOpenModal}
        withOutCloseIcon
        open={openModal}
        width="624px"
      />
    </>
  );
};
