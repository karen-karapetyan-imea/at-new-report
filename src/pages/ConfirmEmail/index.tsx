import { CircularProgress, Typography, Button, Box } from '@mui/material';
import { useSearchParams, useNavigate } from 'react-router-dom';
import LoginIcon from '@mui/icons-material/Login';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';

import { confirmUserEmail } from '/src/services/authService';
import { NewColors } from '/src/globalStyles/colors';

const wrapperStyles = {
  justifyContent: 'center',
  alignItems: 'center',
  height: '100vh',
  display: 'flex',
  width: '100%',
};

type UserData = {
  isAlreadyConfirmed: boolean;
  isConfirmed: boolean;
  description: boolean;
  email: string;
} | null;

const ConfirmEmail = () => {
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [userData, setUserData] = useState<UserData>(null);

  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const token = searchParams.get('token');

  useEffect(() => {
    if (!token) {
      setIsLoading(false);
      navigate('/*');
      return;
    }
    (async () => {
      try {
        const { data } = await confirmUserEmail({ token });
        setUserData(data);
        toast.success('Success');
      } catch (error) {
        setError(error.detail);
        toast.error('Fail');
      } finally {
        setIsLoading(false);
      }
    })();
  }, []);

  return (
    <Box sx={wrapperStyles}>
      {isLoading ? (
        <CircularProgress />
      ) : (
        <Box
          sx={{
            justifyContent: 'center',
            alignItems: 'center',
            display: 'flex',
            height: '100%',
            width: '100%',
          }}
        >
          <Box>
            <Typography
              sx={{
                color: NewColors().textPrimary,
                textAlign: 'center',
                marginBottom: '8px',
                fontSize: '32px',
              }}
            >
              {userData?.isConfirmed
                ? 'Your email has been successfully confirmed'
                : userData?.isAlreadyConfirmed
                  ? 'Your email has already been confirmed'
                  : error
                    ? error
                    : ''}
            </Typography>
            <Button
              onClick={() => navigate('/login')}
              startIcon={<LoginIcon />}
              variant="contained"
              type="submit"
              fullWidth
            >
              Go to Login Page
            </Button>
          </Box>
        </Box>
      )}
    </Box>
  );
};

export default ConfirmEmail;
