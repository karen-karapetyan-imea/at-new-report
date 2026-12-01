import { CircularProgress, InputAdornment, Typography, Button, Grid, Box } from '@mui/material';
import PersonOutlineOutlinedIcon from '@mui/icons-material/PersonOutlineOutlined';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import { yupResolver } from '@hookform/resolvers/yup';
import { BroadcastChannel } from 'broadcast-channel';
import LogoutIcon from '@mui/icons-material/Logout';
import { NavLink, Link } from 'react-router-dom';
import { ReactNode, useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';

import { PasswordStrengthMeter } from '/src/common/components/UI-Components/PasswordStrengthMeter';
import { TextFieldController } from '/src/common/components/UI-Components/TextFieldController';
import { ProductLogoLight, ProductLogoDark, GoogleLogo } from '/src/assets';
import { getGoogleSignInUrl } from '/src/services/googleService';
import { registrationPost } from '/src/services/authService';
import { useThemeContext } from '/src/Contexts/ThemeContext';
import { useDidUpdate } from '/src/hooks/useDidUpdate';
import { NewColors } from '/src/globalStyles/colors';
import { RegistrationSchema } from '/src/constants';

type LayoutProps = {
  setShowRegistrationSuccessPage: (args: boolean) => void;
  setRegistrationEmail: (args: string) => void;
};

interface IFormInputs {
  confirmPassword: string;
  firstName: string;
  lastName: string;
  password: string;
  email: string;
}

export const RegistrationPage = ({
  setShowRegistrationSuccessPage,
  setRegistrationEmail,
}: LayoutProps): ReactNode => {
  const { handleSubmit, control, watch } = useForm<IFormInputs>({
    resolver: yupResolver(RegistrationSchema),
    mode: 'onSubmit',
  });

  const [isLoading, setIsLoading] = useState(false);
  const [openGoogleBroadcastChannel, setOpenGoogleBroadcastChannel] = useState(false);

  const { colorMode } = useThemeContext();

  const handleClickSignUp = async (data: IFormInputs) => {
    try {
      setIsLoading(true);
      await registrationPost(data);
      setRegistrationEmail(data.email);
      setShowRegistrationSuccessPage(true);
    } catch (error) {
      if (error?.response?.status === 400) {
        toast.error(error?.response?.data?.message);
        return;
      }
      toast.error('Fail');
    } finally {
      setIsLoading(false);
    }
  };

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

  useDidUpdate(() => {
    const channel = new BroadcastChannel('Google');
    channel.onmessage = (msg) => {
      if (msg === 'integrated') {
        toast.success('Success');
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
          Let’s Create Your Account.
        </Typography>
        <Typography
          sx={{
            textAlign: 'center',
          }}
          color={NewColors().textSecondary}
        >
          Sign up for free and get started quickly.
        </Typography>
      </Grid>

      <Grid sx={{ justifyContent: 'center', display: 'flex' }} size={12}>
        <Typography
          sx={{
            borderBottom: `1px solid ${NewColors().textPrimary}`,
            textAlign: 'center',
            padding: '4px 24px',
            cursor: 'pointer',
            fontWeight: 600,
          }}
        >
          <NavLink style={{ color: NewColors().textPrimary, textDecoration: 'none' }} to="/login">
            Login
          </NavLink>
        </Typography>
        <Typography
          sx={{
            borderBottom: `4px solid ${NewColors().textPrimary}`,
            textAlign: 'center',
            padding: '4px 24px',
            fontWeight: 600,
          }}
        >
          Signup
        </Typography>
      </Grid>

      <Grid sx={{ paddingTop: '8px !important' }} size={12}>
        <Typography
          sx={{
            fontWeight: 600,
            fontSize: 14,
            pb: '8px',
          }}
          color={NewColors().textSecondary}
        >
          First Name
        </Typography>
        <TextFieldController
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <PersonOutlineOutlinedIcon fontSize="small" color="primary" />
                </InputAdornment>
              ),
            },
          }}
          fieldName="firstName"
          control={control}
        />
      </Grid>

      <Grid sx={{ paddingTop: '0px !important' }} size={12}>
        <Typography
          sx={{
            fontWeight: 600,
            fontSize: 14,
            pb: '8px',
          }}
          color={NewColors().textSecondary}
        >
          Last Name
        </Typography>
        <TextFieldController
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <PersonOutlineOutlinedIcon fontSize="small" color="primary" />
                </InputAdornment>
              ),
            },
          }}
          fieldName="lastName"
          control={control}
        />
      </Grid>

      <Grid sx={{ paddingTop: '0px !important' }} size={12}>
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
        />
      </Grid>

      <Grid spacing={1} container size={12}>
        <Grid
          size={{
            xs: 12,
            md: 6,
          }}
        >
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
            type="password"
          />
          <PasswordStrengthMeter password={watch('password')} />
        </Grid>
        <Grid
          size={{
            xs: 12,
            md: 6,
          }}
        >
          <Typography
            sx={{
              fontWeight: 600,
              fontSize: 14,
              pb: '8px',
            }}
            color={NewColors().textSecondary}
          >
            Confirm Password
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
            fieldName="confirmPassword"
            control={control}
            type="password"
          />
        </Grid>
      </Grid>
      <Grid sx={{ paddingTop: '16px !important' }} size={12}>
        <Button
          endIcon={isLoading ? <CircularProgress color="inherit" size={20} /> : <LogoutIcon />}
          onClick={handleSubmit(handleClickSignUp)}
          disabled={isLoading}
          variant="contained"
          type="submit"
          fullWidth
        >
          Signup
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
          Signup With Google
        </Button>
      </Grid>
      <Grid sx={{ paddingTop: '8px !important' }} size={12}>
        <Typography
          sx={{
            '@media (max-width: 600px)': {
              fontSize: '10px',
            },

            textAlign: 'center',

            fontWeight: '300',
            fontSize: '12px',
          }}
        >
          By creating an account, you are agreeing to our{' '}
          <Link
            style={{ color: NewColors().alternativeColor }}
            to="https://artytraders.com/privacy-policy/"
            target="_blank"
          >
            Terms of Service
          </Link>{' '}
          and{' '}
          <Link
            to="https://artytraders.com/terms-and-conditions/"
            style={{ color: NewColors().alternativeColor }}
            target="_blank"
          >
            Privacy Policy
          </Link>
        </Typography>
      </Grid>
      <Grid sx={{ paddingTop: '16px !important' }} size={12}>
        <Typography
          sx={{
            textAlign: 'center',
            fontWeight: 600,
            fontSize: 14,
          }}
        >
          Already have an account?{' '}
          <NavLink style={{ color: NewColors().alternativeColor }} to="/login">
            Sign in
          </NavLink>
        </Typography>
      </Grid>
    </>
  );
};
