import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import { Typography, Grid, Box } from '@mui/material';
import { NavLink, Link } from 'react-router-dom';
import { ReactNode } from 'react';

import { ProductLogoLight, ProductLogoDark } from '/src/assets';
import { useThemeContext } from '/src/Contexts/ThemeContext';
import { NewColors } from '/src/globalStyles/colors';

export const ResetPasswordSuccessForm = (): ReactNode => {
  const { colorMode } = useThemeContext();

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
          Password Changed!
        </Typography>
      </Grid>
      <Grid sx={{ pt: '0px !important' }} size={12}>
        <Typography
          sx={{
            textAlign: 'center',
          }}
          color={NewColors().textSecondary}
        >
          Your password has been updated. You can now log in with your new password.
        </Typography>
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
          style={{ color: NewColors().alternativeColor, textDecoration: 'none', fontWeight: '500' }}
          to="/login"
        >
          Back to login screen
        </NavLink>
      </Grid>
    </>
  );
};
