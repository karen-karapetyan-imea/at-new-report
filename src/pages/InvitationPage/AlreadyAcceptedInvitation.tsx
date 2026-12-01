import { CheckCircleIcon, ArrowRightIcon } from '@phosphor-icons/react';
import { Typography, Button, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';

import { InvitationDataType } from './constants';

import { PaletteMode, STORAGE_KEY } from '/src/Contexts/ThemeContext';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { logOut } from '/src/services/authService';
import { BoxShadowStyles } from '/src/constants';

type Props = { invitationData: InvitationDataType | null };

export const AlreadyAcceptedInvitation = ({ invitationData }: Props) => {
  const navigate = useNavigate();
  const { isMobile } = useArtyContext();

  const refreshToken = localStorage.getItem('refreshToken');

  const handleGoSignIn = async () => {
    const localStorageUserId = localStorage.getItem('userId');

    if (
      localStorageUserId === String(invitationData?.userId) ||
      localStorageUserId === 'null' ||
      !localStorageUserId
    ) {
      navigate('/login');
      return;
    }
    await logOut({ refreshToken: refreshToken as string });
    const savedTheme = localStorage.getItem(STORAGE_KEY) as null | PaletteMode;
    localStorage.clear();
    localStorage.setItem(STORAGE_KEY, savedTheme as string);
    navigate('/login');
  };

  return (
    <Box
      sx={{
        justifyContent: 'center',
        flexDirection: 'column',
        alignItems: 'center',
        display: 'flex',
        height: '100%',
        width: '100%',
      }}
    >
      <Box
        sx={{
          backgroundColor: NewColors().cardBackground,
          ...BoxShadowStyles,
          width: isMobile ? 'calc(100% - 24px)' : '550px',
          flexDirection: 'column',
          alignItems: 'center',
          overflow: 'hidden',
          display: 'flex',
          padding: '12px',
          gap: '8px',
        }}
      >
        <CheckCircleIcon color={NewColors().alternativeColor} size={32} />
        <Typography
          sx={{
            textAlign: 'center',
            fontWeight: 500,
            fontSize: 24,
          }}
        >
          This invitation has already been accepted
        </Typography>
        <Typography
          sx={{
            textAlign: 'center',
            fontWeight: 400,
            fontSize: 12,
          }}
          color={NewColors().textSecondary}
        >
          You've successfully accepted the invitation to join {invitationData?.workspaceName}. Sign in to your
          ArtyTraders account to access it.
        </Typography>
        <Button
          endIcon={<ArrowRightIcon size={18} />}
          sx={{ width: '50%', mt: '16px' }}
          onClick={handleGoSignIn}
          variant="contained"
          size="small"
        >
          Sign In
        </Button>
      </Box>
    </Box>
  );
};
