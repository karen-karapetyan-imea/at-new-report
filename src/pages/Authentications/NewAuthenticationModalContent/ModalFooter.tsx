import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
import { CircularProgress, Button, Box } from '@mui/material';
import { ArrowRightIcon } from '@phosphor-icons/react';

import { useModalContentContext } from './ModalContent/ModalContentContext';

import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';

type Props = {
  rightButtonAction: () => void;
  leftButtonAction: () => void;
};

export const ModalFooter = ({ rightButtonAction, leftButtonAction }: Props) => {
  const { isLoading, step1Data, step2Data, step3Data, step } = useModalContentContext();

  const { isMobile } = useArtyContext();

  return (
    <Box
      sx={{
        justifyContent: step === 4 ? 'flex-end' : 'space-between',
        borderTop: `1px solid ${NewColors().borderColor}`,
        alignItems: 'center',
        padding: '12px',
        display: 'flex',
      }}
    >
      {step !== 4 && (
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
      )}
      <Button
        disabled={
          isLoading ||
          (step === 1 &&
            (!step1Data?.artistName || !step1Data?.artworkTitle || !step1Data?.medium || !step1Data?.year)) ||
          (step === 2 && !step2Data?.purpose) ||
          (step === 3 && !step3Data?.service)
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
        variant="contained"
        size="small"
      >
        {step === 4 ? 'Submit Another Request' : 'Next'}
      </Button>
    </Box>
  );
};
