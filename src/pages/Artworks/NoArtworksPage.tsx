import { Typography, Button, Box } from '@mui/material';
import { MountainsIcon } from '@phosphor-icons/react';
import { PlusIcon } from '@phosphor-icons/react';

import { FloatingIcon, enterSx } from '/src/common/motion';
import { NewColors } from '/src/globalStyles/colors';

type Props = { setOpenModal: React.Dispatch<React.SetStateAction<boolean>> };

export const NoArtworksPage = ({ setOpenModal }: Props) => {
  const handelOpenUploadArtWorkModal = () => {
    setOpenModal(true);
  };

  return (
    <Box
      sx={{
        ...enterSx('fadeIn'),
        justifyContent: 'center',
        flexDirection: 'column',
        alignItems: 'center',
        height: '100% ',
        display: 'flex',
        width: '100%',
      }}
    >
      <FloatingIcon>
        <MountainsIcon color={NewColors().primary} size={52} />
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
        Upload Your Artworks
      </Typography>
      <Button
        startIcon={<PlusIcon weight="bold" size={16} />}
        sx={enterSx('fadeUp', { delay: 0.25 })}
        onClick={handelOpenUploadArtWorkModal}
        variant="contained"
        color="success"
      >
        Upload Artwork
      </Button>
    </Box>
  );
};
