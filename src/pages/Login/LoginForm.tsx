import { InputAdornment, Typography, Checkbox, Button, Grid, Box } from '@mui/material';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import CircularProgress from '@mui/material/CircularProgress';
import { useNavigate, NavLink, Link } from 'react-router-dom';
import { yupResolver } from '@hookform/resolvers/yup';
import { BroadcastChannel } from 'broadcast-channel';
import LoginIcon from '@mui/icons-material/Login';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';

import { TextFieldController } from '/src/common/components/UI-Components/TextFieldController';
import { ProductLogoLight, ProductLogoDark, GoogleLogo } from '/src/assets';
import { getGoogleSignInUrl } from '/src/services/googleService';
import { useThemeContext } from '/src/Contexts/ThemeContext';
import { useDidUpdate } from '/src/hooks/useDidUpdate';
import { loginPost } from '/src/services/authService';
import { NewColors } from '/src/globalStyles/colors';
import { LoginSchema } from '/src/constants';

interface IFormInputs {
  password: string;
  email: string;
}

export const LoginForm = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [openGoogleBroadcastChannel, setOpenGoogleBroadcastChannel] = useState(false);
  const { colorMode } = useThemeContext();

  const {
    formState: { errors },
    handleSubmit,
    clearErrors,
    setError,
    control,
    watch,
  } = useForm<IFormInputs>({
    resolver: yupResolver(LoginSchema),
    mode: 'onSubmit',
  });

  const handleClickGoogleSignIn = async () => {
    setIsLoading(true);
    const popup = window.open('', 'name', 'height=650,width=680');

    if (!popup) {
      toast.error('The pop-up window was blocked by the browser');
      setIsLoading(false);
      return;
    }
    try {
      const { data } = await getGoogleSignInUrl();
      popup.location.href = data.authorizationUrl;
      setOpenGoogleBroadcastChannel(true);
    } catch (error) {
      console.error(error);
      toast.error('Fail');
    } finally {
      setIsLoading(false);
    }
  };

  const signInClick = async (loginData: IFormInputs): Promise<void> => {
    setIsLoading(true);
    const requestData = {
      password: loginData.password,
      email: loginData.email,
    };
    try {
      const { data } = await loginPost(requestData);
      if (data.tokens.accessToken) {
        localStorage.setItem('token', data.tokens.accessToken);
        localStorage.setItem('refreshToken', data.tokens.refreshToken);
        localStorage.setItem('isOnboarded', data.isOnboarded);
        localStorage.setItem('workspaceId', data.workspaceId);
      }
      setIsLoading(false);

      if (!data.isOnboarded) {
        navigate('/onboarding');
      }

      navigate('/dashboard');
    } catch (error) {
      setIsLoading(false);
      toast.error(error.response.data.detail);
      const { data } = error.response;
      if (error.response.data.detail) {
        setError('email', { message: data.message, type: 'invalid' });
      }
    }
  };

  useEffect(() => {
    if (!errors.email || errors.email.type !== 'invalid') {
      return;
    }
    clearErrors(['email']);
  }, [watch('password')]);

  useEffect(() => {
    const keyDownHandler = (event: KeyboardEvent): void => {
      if (event.key === 'Enter') {
        event.preventDefault();
        handleSubmit(signInClick)();
      }
    };
    document.addEventListener('keydown', keyDownHandler);
    return () => {
      document.removeEventListener('keydown', keyDownHandler);
    };
  }, []);

  useDidUpdate(() => {
    const channel = new BroadcastChannel('Google');
    channel.onmessage = (msg) => {
      if (msg === 'integrated') {
        channel.close();
        setOpenGoogleBroadcastChannel(false);
        window.location.reload();
      }
    };
  }, [openGoogleBroadcastChannel]);

  return (
    <>
      <Grid size={12}>
        <Box sx={{ justifyContent: 'center', display: 'flex', width: '100%' }}>
          <Link to="https://intersa.io/">
            {colorMode === 'dark' ? (
              <Box sx={{ '& svg': { scale: '2' } }}>
                <ProductLogoDark />
              </Box>
            ) : (
              <Box sx={{ '& svg': { scale: '2' } }}>
                <ProductLogoLight />
              </Box>
            )}
          </Link>
        </Box>
      </Grid>
      <Grid size={12}>
        <Typography
          sx={{
            textAlign: 'center',
            fontWeight: 600,
            fontSize: 30,
          }}
        >
          Welcome Back.
        </Typography>
        <Typography
          sx={{
            textAlign: 'center',
          }}
          color={NewColors().textSecondary}
        >
          Let’s sign in to your account and get started.
        </Typography>
      </Grid>

      <Grid sx={{ justifyContent: 'center', display: 'flex' }} size={12}>
        <Typography
          sx={{
            borderBottom: `4px solid ${NewColors().textPrimary}`,
            textAlign: 'center',
            padding: '4px 24px',
            fontWeight: 600,
          }}
        >
          Login
        </Typography>
        <Typography
          sx={{
            borderBottom: `1px solid ${NewColors().textPrimary}`,
            textAlign: 'center',
            padding: '4px 24px',
            cursor: 'pointer',
            fontWeight: 600,
          }}
        >
          <NavLink style={{ color: NewColors().textPrimary, textDecoration: 'none' }} to="/registration">
            Signup
          </NavLink>
        </Typography>
      </Grid>

      <Grid sx={{ mt: '8px' }} size={12}>
        <Typography
          sx={{
            fontWeight: 600,
            fontSize: 14,
            pb: '8px',
          }}
          color={NewColors().textSecondary}
        >
          Email Address
        </Typography>
        <TextFieldController
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <EmailOutlinedIcon fontSize="small" color="primary" />
                </InputAdornment>
              ),
            },
          }}
          fieldName="email"
          control={control}
          autofill={true}
        />
      </Grid>

      <Grid sx={{ mt: '8px' }} size={12}>
        <Typography
          sx={{
            fontWeight: 600,
            fontSize: 14,
            pb: '8px',
          }}
          color={NewColors().textSecondary}
        >
          Password
        </Typography>
        <TextFieldController
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <LockOutlinedIcon fontSize="small" color="primary" />
                </InputAdornment>
              ),
            },
          }}
          fieldName="password"
          control={control}
          autofill={true}
          type="password"
        />
      </Grid>

      <Grid
        sx={{
          justifyContent: 'space-between',
          alignItems: 'center',
          display: 'flex',
        }}
        size={12}
      >
        <Box sx={{ alignItems: 'center', display: 'flex', gap: '6px' }}>
          <Checkbox defaultChecked />
          <Typography
            sx={{
              fontSize: 14,
            }}
          >
            Remember Me
          </Typography>
        </Box>

        <NavLink
          style={{
            color: NewColors().alternativeColor,
            fontWeight: '600',
            fontSize: '14px',
          }}
          to="/forgot-password"
        >
          Forgot Password?
        </NavLink>
      </Grid>
      <Grid sx={{ pt: '32px !important' }} size={12}>
        <Button
          endIcon={isLoading ? <CircularProgress color="inherit" size={20} /> : <LoginIcon />}
          disabled={isLoading || !!Object.keys(errors).length}
          onClick={handleSubmit(signInClick)}
          variant="contained"
          fullWidth
        >
          Login
        </Button>
      </Grid>
      <Grid size={12}>
        <Button
          sx={{ backgroundColor: 'white', color: 'black' }}
          onClick={handleClickGoogleSignIn}
          startIcon={<GoogleLogo />}
          disabled={isLoading}
          variant="contained"
          fullWidth
        >
          Login With Google
        </Button>
      </Grid>
      <Grid sx={{ paddingTop: '32px !important' }} size={12}>
        <Typography
          sx={{
            textAlign: 'center',
            fontWeight: 700,
            fontSize: 14,
          }}
        >
          Don’t have an account?{' '}
          <NavLink style={{ color: NewColors().alternativeColor }} to="/registration">
            Sign Up
          </NavLink>
        </Typography>
      </Grid>
    </>
  );
};
