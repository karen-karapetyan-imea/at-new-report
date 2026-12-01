import { Typography, Button, Box } from '@mui/material';
import { PlusIcon } from '@phosphor-icons/react';

import { useOrganizationContext } from '/src/Contexts/OrganizationContext';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { enterSx } from '/src/common/motion';
import { OWNER } from '/src/constants';

type Props = { setOpenModal: React.Dispatch<React.SetStateAction<boolean>> };

export const PageHeader = ({ setOpenModal }: Props) => {
  const { isMobile } = useArtyContext();
  const { currentWorkspaceUserRole } = useOrganizationContext();
  const handelOpenInviteModal = () => {
    setOpenModal(true);
  };

  return (
    <Box
      sx={{
        justifyContent: 'space-between',
        padding: '12px 12px 24px 12px',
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
        Team & Access
      </Typography>
      <Button
        startIcon={<PlusIcon weight="bold" size={16} />}
        disabled={currentWorkspaceUserRole !== OWNER}
        sx={enterSx('scaleIn', { delay: 0.1 })}
        onClick={handelOpenInviteModal}
        variant="contained"
        size="small"
      >
        {isMobile ? 'Invite' : 'Invite Team Member'}
      </Button>
    </Box>
  );
};
