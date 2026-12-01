import { Box } from '@mui/material';

import { LeftSideBottom } from './LeftSideBottom';
import { Step1 } from './Steps/Step1/index.tsx';
import { Step2 } from './Steps/Step2/index.tsx';
import { Step3 } from './Steps/Step3/index.tsx';
import { Step4 } from './Steps/Step4/index.tsx';

import { useSingleVerificationContext } from '/src/Contexts/SingleVerificationContext';
import { useArtyContext } from '/src/Contexts/ArtyContext.tsx';
import { ScrollBarStylesGenerator } from '/src/utils';
import { enterSx } from '/src/common/motion';

export const LeftSide = () => {
  const { activeStep } = useSingleVerificationContext();
  const { isMobile } = useArtyContext();

  const generateContent = () => {
    switch (activeStep) {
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
    <Box sx={{ height: '100%', width: '100%' }}>
      <Box
        sx={{
          width: '100%',
          ...ScrollBarStylesGenerator(`calc(100% - ${isMobile ? '46px' : '46px'})`, '', '8px'),
        }}
      >
        <Box sx={enterSx('fadeUp')} key={activeStep}>
          {generateContent()}
        </Box>
      </Box>
      <LeftSideBottom />
    </Box>
  );
};
