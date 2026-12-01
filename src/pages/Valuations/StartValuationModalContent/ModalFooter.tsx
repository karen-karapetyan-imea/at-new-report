import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
import { CircularProgress, Button, Box } from '@mui/material';
import { ArrowRightIcon } from '@phosphor-icons/react';

import { useModalContentContext } from './ModalContent/ModalContentContext';
import { getValidDocuments } from './constants';

import { useOrganizationContext } from '/src/Contexts/OrganizationContext';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';

type Props = {
  rightButtonAction: () => void;
  leftButtonAction: () => void;
};

export const ModalFooter = ({ rightButtonAction, leftButtonAction }: Props) => {
  const { valuationType, artworkType, isLoading, step3Data, step } = useModalContentContext();

  const { isMobile } = useArtyContext();
  const { userInfo } = useOrganizationContext();

  const canNotValuate =
    (valuationType === 'BASIC' && userInfo.credits < 85) ||
    (valuationType === 'PRO' && userInfo.credits < 285);

  return (
    <Box
      sx={{
        borderTop: `1px solid ${NewColors().borderColor}`,
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '12px',
        display: 'flex',
      }}
    >
      <Button
        sx={{ display: step === 1 ? 'none' : 'block', height: isMobile ? '32px' : '' }}
        onClick={leftButtonAction}
        disabled={isLoading}
        variant="contained"
        color="secondary"
        size="small"
      >
        Back
      </Button>
      <Button
        disabled={
          (step === 2 && !artworkType) ||
          isLoading ||
          (step === 3 &&
            (artworkType === 'New'
              ? !step3Data.newArtwork?.title ||
                !step3Data.newArtwork?.artist ||
                (!step3Data.newArtwork?.imgURL && !step3Data.newArtwork.file) ||
                !step3Data.newArtwork?.artworkHeight ||
                !step3Data.newArtwork?.artworkLocation ||
                !step3Data.newArtwork?.unit ||
                !step3Data.newArtwork?.artworkWidth ||
                (step3Data.newArtwork?.hasOwnership === 'true' &&
                  getValidDocuments(step3Data.newArtwork?.documents || []).length < 1)
              : !step3Data.existingArtwork)) ||
          (step === 4 && !valuationType) ||
          (step === 4 && canNotValuate)
        }
        endIcon={
          isLoading ? (
            <CircularProgress color="inherit" size={18} />
          ) : step === 4 ? (
            <ArrowRightIcon />
          ) : (
            <KeyboardArrowRightIcon />
          )
        }
        onClick={rightButtonAction}
        fullWidth={step === 1}
        variant="contained"
        size="small"
      >
        {step === 1 ? 'Start' : step === 4 ? 'Start Valuation' : 'Next'}
      </Button>
    </Box>
  );
};
