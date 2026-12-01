import { SetStateAction, Dispatch } from 'react';
import { Box } from '@mui/material';

import { BasicValuationSection } from './BasicValuationSection';
import { ProValuationSection } from './ProValuationSection';
import { SectionHeader } from '../UI/SectionHeader';

import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';

type Props = {
  setIsProcessing: Dispatch<SetStateAction<boolean>>;
  isBasicValuation?: boolean;
};

export const UnlockYourValuation = ({ isBasicValuation, setIsProcessing }: Props) => {
  const { isMobile } = useArtyContext();

  return (
    <Box
      sx={{
        backgroundColor: NewColors().mineBackground,
        flexDirection: 'column',
        display: 'flex',
        padding: '12px',
        width: '100%',
        ...BoxShadowStyles,
      }}
    >
      <SectionHeader title="Unlock Your Valuation" />
      <Box sx={{ flexDirection: isMobile ? 'column' : 'row', display: 'flex', gap: '16px' }}>
        <BasicValuationSection isBasicValuation={isBasicValuation} setIsProcessing={setIsProcessing} />
        <ProValuationSection isBasicValuation={isBasicValuation} setIsProcessing={setIsProcessing} />
      </Box>
    </Box>
  );
};
