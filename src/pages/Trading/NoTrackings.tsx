import { PulseIcon, PlusIcon } from '@phosphor-icons/react';
import { Typography, Button, Box } from '@mui/material';
import { SetStateAction, Dispatch } from 'react';

import { FloatingIcon, enterSx } from '/src/common/motion';
import { NewColors } from '/src/globalStyles/colors';

type Props = { setOpenStartTrackingModal: Dispatch<SetStateAction<boolean>> };

export const NoTrackings = ({ setOpenStartTrackingModal }: Props) => {
  const handleOpenStartTrackingModal = () => setOpenStartTrackingModal(true);

  return (
    <Box
      sx={{
        ...enterSx('fadeIn'),
        height: 'calc(100% - 57px)',
        justifyContent: 'center',
        flexDirection: 'column',
        alignItems: 'center',
        display: 'flex',
        width: '100%',
      }}
    >
      <FloatingIcon>
        <PulseIcon color={NewColors().primary} size={52} />
      </FloatingIcon>
      <Typography
        sx={{
          textAlign: 'center',
          fontWeight: 600,
          fontSize: 22,
          ...enterSx('fadeUp', { delay: 0.15 }),
          mb: '16px',
          mt: '8px',
        }}
        color={NewColors().textSecondary}
      >
        Create Live Tracking Session
      </Typography>
      <Button
        startIcon={<PlusIcon weight="bold" size={16} />}
        sx={enterSx('fadeUp', { delay: 0.25 })}
        onClick={handleOpenStartTrackingModal}
        variant="contained"
        color="success"
        size="small"
      >
        Create New Session
      </Button>
    </Box>
  );
};
