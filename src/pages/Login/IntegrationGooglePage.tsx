import CheckCircleOutlineRoundedIcon from '@mui/icons-material/CheckCircleOutlineRounded';
import CancelOutlinedIcon from '@mui/icons-material/CancelOutlined';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { BroadcastChannel } from 'broadcast-channel';
import { Typography, Box } from '@mui/material';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';

import { LayoutLoader } from '/src/common/components/UI-Components/LayoutLoader';
import { getGoogleTokenPost } from '/src/services/googleService';
import { NewColors } from '/src/globalStyles/colors';

const IntegrationGooglePage = () => {
  const [isPageLoading, setIsPageLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  const navigate = useNavigate();

  const [params] = useSearchParams();

  useEffect(() => {
    (async () => {
      try {
        const code = params.get('code');
        const state = params.get('state');

        if (!code || !state) {
          return;
        }

        const { data } = await getGoogleTokenPost({ state, code });

        if (data.tokens.accessToken) {
          localStorage.setItem('token', data.tokens.accessToken);
          localStorage.setItem('refreshToken', data.tokens.refreshToken);
          localStorage.setItem('isOnboarded', data.isOnboarded);
          localStorage.setItem('workspaceId', data.workspaceId);
        }

        const isPopup = !!window.opener && window.opener !== window;

        const channel = new BroadcastChannel('Google');
        channel.postMessage('integrated');
        setIsPageLoading(false);
        channel.close();
        if (isPopup) {
          window.close();
        } else {
          navigate(data.isOnboarded ? '/dashboard' : '/onboarding', { replace: true });
        }
      } catch (error) {
        setIsError(true);
        console.error(error);
        toast.error(error.response.data.message);
        setIsPageLoading(false);
        setTimeout(() => {
          window.close();
        }, 10000);
      }
    })();
  }, []);

  return (
    <Box
      sx={{
        justifyContent: 'center',
        alignItems: 'center',
        display: 'flex',
        height: '100vh',
        width: '100%',
      }}
    >
      {isPageLoading ? (
        <LayoutLoader />
      ) : isError ? (
        <Box
          sx={{
            justifyContent: 'center',
            flexDirection: 'column',
            alignItems: 'center',
            display: 'flex',
          }}
        >
          <Box
            sx={{
              backgroundColor: NewColors().alternativeColor,
              justifyContent: 'center',
              alignItems: 'center',
              borderRadius: '50%',
              padding: '16px',
              display: 'flex',
              height: '70px',
              color: 'white',
              width: '70px',
            }}
          >
            <CheckCircleOutlineRoundedIcon sx={{ height: '40px', width: '40px' }} color="inherit" />
          </Box>
          <Typography
            sx={{
              fontWeight: 400,
              fontSize: 48,
            }}
            color={NewColors().alternativeColor}
          >
            Success
          </Typography>
          <Typography
            sx={{
              fontWeight: 400,
              fontSize: 24,
            }}
          >
            Your integration has been processed successfully
          </Typography>
        </Box>
      ) : (
        <Box
          sx={{
            justifyContent: 'center',
            flexDirection: 'column',
            alignItems: 'center',
            display: 'flex',
          }}
        >
          <Box
            sx={{
              backgroundColor: NewColors().invalid,
              justifyContent: 'center',
              alignItems: 'center',
              borderRadius: '50%',
              padding: '16px',
              display: 'flex',
              height: '70px',
              width: '70px',
            }}
          >
            <CancelOutlinedIcon sx={{ height: '40px', color: 'white', width: '40px' }} />
          </Box>
          <Typography
            sx={{
              fontWeight: 400,
              fontSize: 48,
            }}
            color={NewColors().invalid}
          >
            Oh No!
          </Typography>
          <Typography
            sx={{
              fontWeight: 400,
              fontSize: 28,
            }}
          >
            Something went wrong. Please try again.
          </Typography>
        </Box>
      )}
    </Box>
  );
};

export default IntegrationGooglePage;
