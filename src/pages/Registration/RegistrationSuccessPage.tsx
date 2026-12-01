import { CircularProgress, Typography, Button, Grid, Box } from '@mui/material';
import ForwardToInboxIcon from '@mui/icons-material/ForwardToInbox';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import { NavLink, Link } from 'react-router-dom';
import { ReactNode, useState } from 'react';
import { toast } from 'react-toastify';

import { ProductLogoLight, ProductLogoDark } from '/src/assets';
import { resendConfirmEmail } from '/src/services/authService';
import { useThemeContext } from '/src/Contexts/ThemeContext';
import { NewColors } from '/src/globalStyles/colors';

type Props = {
  registrationEmail: string;
};

export const RegistrationSuccessPage = ({ registrationEmail }: Props): ReactNode => {
  const [isLoading, setIsLoading] = useState(false);

  const { colorMode } = useThemeContext();

  const resendVerifyEmail = async () => {
    setIsLoading(true);
    try {
      await resendConfirmEmail(registrationEmail);
      setIsLoading(false);
      toast.success('Success');
    } catch (error) {
      setIsLoading(false);
      console.error(error);
      toast.error('Fail');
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
          Thank You for Registering!
        </Typography>
        <Typography
          sx={{
            textAlign: 'center',
          }}
          color={NewColors().textSecondary}
        >
          An email has been sent to your inbox. Please click on the provided link to verify your email address
          and complete the registration process.
        </Typography>
      </Grid>

      <Grid
        sx={{
          justifyContent: 'center',
          width: '100%',
          my: '8px',
        }}
        container
      >
        <Button
          sx={{
            '@media (max-width: 490px)': {
              width: '80%',
            },
            width: '70%',
          }}
          endIcon={isLoading ? <CircularProgress color="inherit" size={20} /> : <ForwardToInboxIcon />}
          onClick={resendVerifyEmail}
          variant="contained"
          type="submit"
          fullWidth
        >
          Resend Verification Email
        </Button>
      </Grid>
      <Grid
        sx={{
          paddingTop: '24px !important',
          justifyContent: 'center',
          alignItems: 'center',
          display: 'flex',
        }}
        size={12}
      >
        <ArrowBackIosIcon sx={{ color: NewColors().alternativeColor, fontSize: '14px' }} />
        <NavLink
          style={{ color: NewColors().alternativeColor, textDecoration: 'none', fontWeight: '400' }}
          to="/login"
        >
          Back to login screen
        </NavLink>
      </Grid>
    </>
  );
};
