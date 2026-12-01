import { Typography, Button, Box } from '@mui/material';
import { PlusIcon } from '@phosphor-icons/react';

import { useOrganizationContext } from '/src/Contexts/OrganizationContext';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { enterSx } from '/src/common/motion';
import { VIEWER } from '/src/constants';

type Props = { setOpenModal: React.Dispatch<React.SetStateAction<boolean>> };

export const PageHeader = ({ setOpenModal }: Props) => {
  const { isMobile } = useArtyContext();
  const { currentWorkspaceUserRole } = useOrganizationContext();

  const handelOpenUploadArtWorkModal = () => {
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
        My Artworks
      </Typography>
      <Button
        startIcon={<PlusIcon weight="bold" size={16} />}
        disabled={currentWorkspaceUserRole === VIEWER}
        sx={enterSx('scaleIn', { delay: 0.1 })}
        onClick={handelOpenUploadArtWorkModal}
        variant="contained"
        size="small"
      >
        {isMobile ? 'Upload' : 'Upload Artwork'}
      </Button>
    </Box>
  );
};
