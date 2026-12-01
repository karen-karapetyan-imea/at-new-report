import { CircularProgress, InputAdornment, Typography, Button, Grid, Box } from '@mui/material';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import { yupResolver } from '@hookform/resolvers/yup';
import { NavLink, Link } from 'react-router-dom';
import LockIcon from '@mui/icons-material/Lock';
import { ReactNode, useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';

import { TextFieldController } from '/src/common/components/UI-Components/TextFieldController';
import { ProductLogoLight, ProductLogoDark } from '/src/assets';
import { forgotPasswordPost } from '/src/services/authService';
import { useThemeContext } from '/src/Contexts/ThemeContext';
import { ForgotPasswordSchema } from '/src/constants';
import { NewColors } from '/src/globalStyles/colors';

type LayoutProps = {
  setShowSecondPage: (args: boolean) => void;
  setEmail: (args: string) => void;
};

interface IFormInputs {
  email: string;
}

export const ForgotPasswordForm = ({ setShowSecondPage, setEmail }: LayoutProps): ReactNode => {
  const [isLoading, setIsLoading] = useState(false);

  const { colorMode } = useThemeContext();

  const { handleSubmit, control } = useForm<IFormInputs>({
    resolver: yupResolver(ForgotPasswordSchema),
    mode: 'onSubmit',
  });

  const handleSendResetPasswordEmail = async (data: IFormInputs): Promise<void> => {
    setIsLoading(true);
    try {
      await forgotPasswordPost(data.email);
      setIsLoading(false);
      setEmail(data.email);
      toast.success('Success');
      setShowSecondPage(true);
    } catch (error) {
      toast.error('Fail');
      console.error(error);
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
          Forgot Password
        </Typography>
      </Grid>
      <Grid sx={{ pt: '0px !important' }} size={12}>
        <Typography
          sx={{
            textAlign: 'center',
          }}
          color={NewColors().textSecondary}
        >
          Don’t worry, mate! We can restore it for you.
        </Typography>
      </Grid>
      <Grid sx={{ paddingTop: '32px !important' }} size={12}>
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
      <Grid sx={{ mt: '12px' }} size={12}>
        <Button
          endIcon={isLoading ? <CircularProgress color="inherit" size={20} /> : <LockIcon />}
          onClick={handleSubmit(handleSendResetPasswordEmail)}
          variant="contained"
          type="submit"
          fullWidth
        >
          Reset Password
        </Button>
      </Grid>
      <Grid
        sx={{
          paddingTop: '16px !important',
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
