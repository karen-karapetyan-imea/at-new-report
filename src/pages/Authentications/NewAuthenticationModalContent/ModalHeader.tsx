import { Typography, Box } from '@mui/material';

import { HeaderStepDescriptions } from './constants';

import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';

type Props = { step: number };

export const ModalHeader = ({ step }: Props) => {
  const { isMobile } = useArtyContext();

  return (
    <Box
      sx={{
        flexDirection: 'column',
        padding: '12px',
        display: 'flex',
      }}
    >
      <Typography
        sx={{
          fontSize: isMobile ? 16 : 18,
          fontWeight: 600,
        }}
      >
        Request New Authentication
      </Typography>
      <Typography
        sx={{
          fontSize: isMobile ? 10 : 14,
          fontWeight: 400,
        }}
        color={NewColors().textSecondary}
      >
        Step {step} of 4: {HeaderStepDescriptions[step - 1]}
      </Typography>
    </Box>
  );
};
