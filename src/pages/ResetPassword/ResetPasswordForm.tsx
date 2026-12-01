import { CircularProgress, InputAdornment, Typography, Button, Grid, Box } from '@mui/material';
import { useSearchParams, useNavigate, NavLink, Link } from 'react-router-dom';
import NearMeOutlinedIcon from '@mui/icons-material/NearMeOutlined';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import { yupResolver } from '@hookform/resolvers/yup';
import { ReactNode, useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';

import { PasswordStrengthMeter } from '/src/common/components/UI-Components/PasswordStrengthMeter';
import { TextFieldController } from '/src/common/components/UI-Components/TextFieldController';
import { ProductLogoLight, ProductLogoDark } from '/src/assets';
import { resetPasswordPost } from '/src/services/authService';
import { useThemeContext } from '/src/Contexts/ThemeContext';
import { NewColors } from '/src/globalStyles/colors';
import { ResetPasswordSchema } from '/src/constants';

type LayoutProps = {
  setShowSecondPage: (args: boolean) => void;
};

interface IFormInputs {
  confirmPassword: string;
  password: string;
}

export const ResetPasswordForm = ({ setShowSecondPage }: LayoutProps): ReactNode => {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const { colorMode } = useThemeContext();

  const token = searchParams.get('token');

  const { handleSubmit, control, watch } = useForm<IFormInputs>({
    resolver: yupResolver(ResetPasswordSchema),
    mode: 'onSubmit',
  });

  const handleSendResetPasswordEmail = async (data: IFormInputs): Promise<void> => {
    if (!token) {
      setIsLoading(false);
      navigate('/*');
      return;
    }
    setIsLoading(true);
    try {
      await resetPasswordPost({ newPassword: data.password, token });
      setIsLoading(false);
      setShowSecondPage(true);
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
          Create New Password
        </Typography>
      </Grid>
      <Grid sx={{ pt: '0px !important' }} size={12}>
        <Typography
          sx={{
            textAlign: 'center',
          }}
          color={NewColors().textSecondary}
        >
          Your new password must be different from previously used passwords.
        </Typography>
      </Grid>
      <Grid size={12}>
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
      <Grid sx={{ mt: '6px' }} size={12}>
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
      <Grid size={12}>
        <Button
          endIcon={isLoading ? <CircularProgress color="inherit" size={20} /> : <NearMeOutlinedIcon />}
          onClick={handleSubmit(handleSendResetPasswordEmail)}
          sx={{ marginTop: '16px' }}
          variant="contained"
          type="submit"
          fullWidth
        >
          Reset password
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
          style={{ color: NewColors().alternativeColor, textDecoration: 'none', fontWeight: '500' }}
          to="/login"
        >
          Back to login screen
        </NavLink>
      </Grid>
    </>
  );
};
