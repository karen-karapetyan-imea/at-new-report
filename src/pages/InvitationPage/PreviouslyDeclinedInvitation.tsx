import { ArrowRightIcon, XCircleIcon } from '@phosphor-icons/react';
import { Typography, Button, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';

import { InvitationDataType } from './constants';

import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';

type Props = { invitationData: InvitationDataType | null };

export const PreviouslyDeclinedInvitation = ({ invitationData }: Props) => {
  const navigate = useNavigate();
  const { isMobile } = useArtyContext();

  const handleGoSignIn = () => {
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
        <XCircleIcon color={NewColors().invalid} size={32} />
        <Typography
          sx={{
            textAlign: 'center',
            fontWeight: 500,
            fontSize: 24,
          }}
        >
          This invitation has been declined
        </Typography>
        <Typography
          sx={{
            textAlign: 'center',
            fontWeight: 400,
            fontSize: 12,
          }}
          color={NewColors().textSecondary}
        >
          Contact the Owner or an Administrator of {invitationData?.workspaceName} if you need a new
          invitation.
        </Typography>
        <Button
          endIcon={<ArrowRightIcon size={18} />}
          sx={{ width: '50%', mt: '16px' }}
          onClick={handleGoSignIn}
          variant="contained"
          size="small"
        >
          Back Sign In
        </Button>
      </Box>
    </Box>
  );
};
