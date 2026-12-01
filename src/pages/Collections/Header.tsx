import { Typography, Button, Box } from '@mui/material';
import { SetStateAction, Dispatch } from 'react';
import { PlusIcon } from '@phosphor-icons/react';

import { useOrganizationContext } from '/src/Contexts/OrganizationContext';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { enterSx } from '/src/common/motion';
import { VIEWER } from '/src/constants';

type Props = { setOpenCreateCollectionModal: Dispatch<SetStateAction<boolean>> };

export const Header = ({ setOpenCreateCollectionModal }: Props) => {
  const { isMobile } = useArtyContext();
  const { currentWorkspaceUserRole } = useOrganizationContext();

  const handleOpenModal = () => {
    setOpenCreateCollectionModal(true);
  };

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
        My Collections
      </Typography>
      <Button
        startIcon={<PlusIcon weight="bold" size={16} />}
        disabled={currentWorkspaceUserRole === VIEWER}
        sx={enterSx('scaleIn', { delay: 0.1 })}
        onClick={handleOpenModal}
        variant="contained"
        size="small"
      >
        {isMobile ? 'Create' : 'Create Collection'}
      </Button>
    </Box>
  );
};
