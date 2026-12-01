import { Typography, Button, Box } from '@mui/material';
import { UsersThreeIcon } from '@phosphor-icons/react';
import { PlusIcon } from '@phosphor-icons/react';

import { FloatingIcon, enterSx } from '/src/common/motion';
import { NewColors } from '/src/globalStyles/colors';

type Props = { setOpenModal: React.Dispatch<React.SetStateAction<boolean>> };

export const NoMembersPage = ({ setOpenModal }: Props) => {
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
        <UsersThreeIcon color={NewColors().primary} size={52} />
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
        Invite Team Members
      </Typography>
      <Button
        startIcon={<PlusIcon weight="bold" size={16} />}
        sx={enterSx('fadeUp', { delay: 0.25 })}
        onClick={handelOpenUploadArtWorkModal}
        variant="contained"
        color="success"
      >
        Invite Members
      </Button>
    </Box>
  );
};
