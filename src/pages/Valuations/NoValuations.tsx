import { CurrencyCircleDollarIcon } from '@phosphor-icons/react';
import { Typography, Button, Box } from '@mui/material';
import { SetStateAction, Dispatch } from 'react';
import { PlusIcon } from '@phosphor-icons/react';

import { useOrganizationContext } from '/src/Contexts/OrganizationContext';
import { FloatingIcon, enterSx } from '/src/common/motion';
import { NewColors } from '/src/globalStyles/colors';
import { VIEWER } from '/src/constants';

type Props = { setOpenStartValuationModal: Dispatch<SetStateAction<boolean>> };

export const NoValuations = ({ setOpenStartValuationModal }: Props) => {
  const { currentWorkspaceUserRole } = useOrganizationContext();

  const handleOpenModal = () => {
    setOpenStartValuationModal(true);
  };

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
        <CurrencyCircleDollarIcon color={NewColors().primary} size={52} />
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
        Add your Artwork to Valuate.
      </Typography>
      <Button
        startIcon={<PlusIcon weight="bold" size={16} />}
        disabled={currentWorkspaceUserRole === VIEWER}
        sx={enterSx('fadeUp', { delay: 0.25 })}
        onClick={handleOpenModal}
        variant="contained"
        color="success"
      >
        Add Your First Valuation
      </Button>
    </Box>
  );
};
