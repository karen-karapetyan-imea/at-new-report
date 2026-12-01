import { Typography, Button, Box } from '@mui/material';
import { PlusIcon } from '@phosphor-icons/react';
import { SetStateAction, Dispatch } from 'react';

import { useOrganizationContext } from '/src/Contexts/OrganizationContext';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { enterSx } from '/src/common/motion';
import { VIEWER } from '/src/constants';

type Props = { setOpenStartTrackingModal: Dispatch<SetStateAction<boolean>> };

export const AllTrackingsHeader = ({ setOpenStartTrackingModal }: Props) => {
  const { isMobile } = useArtyContext();
  const { currentWorkspaceUserRole } = useOrganizationContext();

  const handleOpenStartTrackingModal = () => setOpenStartTrackingModal(true);

  return (
    <Box
      sx={{
        padding: isMobile ? '10px 12px' : '12px',
        justifyContent: 'space-between',
        alignItems: 'center',
        display: 'flex',
      }}
    >
      <Typography
        sx={[
          {
            fontWeight: isMobile ? 600 : 700,
            fontSize: isMobile ? 16 : 20,
          },
          enterSx('slideRight'),
        ]}
      >
        Live Tracking Sessions
      </Typography>
      <Button
        startIcon={<PlusIcon weight="bold" size={16} />}
        disabled={currentWorkspaceUserRole === VIEWER}
        sx={enterSx('scaleIn', { delay: 0.1 })}
        onClick={handleOpenStartTrackingModal}
        variant="contained"
        size="small"
      >
        {isMobile ? 'New' : 'New Session'}
      </Button>
    </Box>
  );
};
