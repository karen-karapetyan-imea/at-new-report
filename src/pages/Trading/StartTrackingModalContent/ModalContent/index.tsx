import { Box } from '@mui/material';

import { useModalContentContext } from './ModalContentContext';
import { Step1 } from './Step1';
import { Step2 } from './Step2';
import { Step3 } from './Step3';
import { Step4 } from './Step4';

import { useStepEnterVariant, enterSx } from '/src/common/motion';

export const ModalContent = () => {
  const { step } = useModalContentContext();
  const enterVariant = useStepEnterVariant(step);

  const generateContent = () => {
    switch (step) {
      case 1:
        return <Step1 />;
      case 2:
        return <Step2 />;
      case 3:
        return <Step3 />;
      case 4:
        return <Step4 />;
      default:
        return null;
    }
  };

  return (
    <Box sx={enterSx(enterVariant)} key={step}>
      {generateContent()}
    </Box>
  );
};
