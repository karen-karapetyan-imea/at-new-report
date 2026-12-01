import { CircularProgress, Typography, Button, Grid, Box } from '@mui/material';
import ForwardToInboxIcon from '@mui/icons-material/ForwardToInbox';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import { NavLink, Link } from 'react-router-dom';
import { ReactNode, useState } from 'react';
import { toast } from 'react-toastify';

import { resendForgotPasswordPost } from '/src/services/authService';
import { ProductLogoLight, ProductLogoDark } from '/src/assets';
import { useThemeContext } from '/src/Contexts/ThemeContext';
import { NewColors } from '/src/globalStyles/colors';

type LayoutProps = { email: string };

export const ForgotPasswordSuccessForm = ({ email }: LayoutProps): ReactNode => {
  const [isLoading, setIsLoading] = useState(false);

  const { colorMode } = useThemeContext();

  const handleResendEmail = async (): Promise<void> => {
    setIsLoading(true);
    try {
      await resendForgotPasswordPost(email);
      toast.success('Success');
      setIsLoading(false);
    } catch (error) {
      console.error(error);
      toast.error('Fail');
    } finally {
      setIsLoading(false);
    }
  };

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
      <Grid sx={{ mt: '12px' }} size={12}>
        <Typography
          sx={{
            textAlign: 'center',
            fontWeight: 600,
            fontSize: 30,
          }}
        >
          Password Reset Email Sent
        </Typography>
      </Grid>
      <Grid sx={{ pt: '0px !important' }} size={12}>
        <Typography
          sx={{
            textAlign: 'center',
          }}
          color={NewColors().textSecondary}
        >
          We've sent a password reset link to {email}. Please check your inbox and follow the instructions to
          reset your password.
        </Typography>
      </Grid>
      <Grid
        sx={{
          justifyContent: 'center',
          pt: '32px !important',
          width: '100%',
        }}
        container
      >
        <Button
          sx={{
            '@media (max-width: 490px)': {
              width: '100%',
            },
            width: '70%',
          }}
          endIcon={isLoading ? <CircularProgress color="inherit" size={20} /> : <ForwardToInboxIcon />}
          onClick={handleResendEmail}
          variant="contained"
          type="submit"
          fullWidth
        >
          Click to Resend
        </Button>
      </Grid>
      <Grid
        sx={{
          paddingTop: '12px !important',
          justifyContent: 'center',
          alignItems: 'center',
          display: 'flex',
        }}
        size={12}
      >
        <ArrowBackIosIcon sx={{ color: NewColors().alternativeColor, fontSize: '14px' }} />
        <NavLink style={{ color: NewColors().alternativeColor, fontWeight: '500' }} to="/login">
          Back to login screen
        </NavLink>
      </Grid>
    </>
  );
};
