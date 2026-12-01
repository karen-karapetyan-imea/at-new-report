import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
import { CircularProgress, Button, Box } from '@mui/material';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';

import { useModalContentContext } from './ModalContent/ModalContentContext';

import { useOrganizationContext } from '/src/Contexts/OrganizationContext';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';

type Props = {
  rightButtonAction: () => void;
  leftButtonAction: () => void;
};

export const ModalFooter = ({ rightButtonAction, leftButtonAction }: Props) => {
  const {
    selectedArtworksCount,
    selectedCollectionId,
    selectedArtworkId,
    trackingName,
    trackingType,
    isLoading,
    step,
  } = useModalContentContext();

  const { userInfo } = useOrganizationContext();
  const { isMobile } = useArtyContext();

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
        sx={{ height: isMobile ? '32px' : '' }}
        onClick={leftButtonAction}
        disabled={isLoading}
        variant="contained"
        color="secondary"
        size="small"
      >
        {step > 1 ? 'Back' : 'Cancel'}
      </Button>
      <Button
        disabled={
          (step === 1 && !trackingName) ||
          (step === 2 && !trackingType) ||
          isLoading ||
          (step === 3 &&
            ((trackingType === 'ARTWORK' && !selectedArtworkId) ||
              (trackingType === 'COLLECTION' && !selectedCollectionId)))
        }
        endIcon={
          isLoading ? (
            <CircularProgress color="inherit" size={18} />
          ) : step === 4 ? (
            <TrendingUpIcon />
          ) : (
            <KeyboardArrowRightIcon />
          )
        }
        onClick={rightButtonAction}
        variant="contained"
        size="small"
      >
        {step === 4
          ? userInfo.subscription.artwork_left && userInfo.subscription.artwork_left >= selectedArtworksCount
            ? 'Start Tracking'
            : 'Create'
          : 'Next'}
      </Button>
    </Box>
  );
};
