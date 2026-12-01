import { CircularProgress, InputAdornment, Typography, TextField, Button, Grid, Box } from '@mui/material';
import PersonOutlineOutlinedIcon from '@mui/icons-material/PersonOutlineOutlined';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { yupResolver } from '@hookform/resolvers/yup';
import LogoutIcon from '@mui/icons-material/Logout';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { useState } from 'react';

import { PasswordStrengthMeter } from '/src/common/components/UI-Components/PasswordStrengthMeter';
import { TextFieldController } from '/src/common/components/UI-Components/TextFieldController';
import { InvitedRegistrationSchema, BoxShadowStyles } from '/src/constants';
import { invitedRegistrationPost } from '/src/services/workspacesService';
import { ProductLogoLight, ProductLogoDark } from '/src/assets';
import { useThemeContext } from '/src/Contexts/ThemeContext';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';

interface IFormInputs {
  repeatPassword: string;
  firstName: string;
  lastName: string;
  password: string;
}

type Props = { userEmail: string };

export const SecondPage = ({ userEmail }: Props) => {
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

  const { handleSubmit, control, watch } = useForm<IFormInputs>({
    resolver: yupResolver(InvitedRegistrationSchema),
    mode: 'onSubmit',
  });

  const { invitationId } = useParams();
  const { isMobile } = useArtyContext();

  const { colorMode } = useThemeContext();

  const handleClickSignUp = async (data: IFormInputs) => {
    try {
      setIsLoading(true);
      const { data: loginData } = await invitedRegistrationPost({
        invitationId: invitationId!,
        payload: data,
      });
      localStorage.setItem('token', loginData.accessToken);
      localStorage.setItem('refreshToken', loginData.refreshToken);
      localStorage.setItem('isOnboarded', 'true');
      localStorage.setItem('workspaceId', loginData.workspaceId);
      setIsLoading(false);
      navigate('/dashboard');
      window.location.reload();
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

  return (
    <Box
      sx={{
        justifyContent: 'center',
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
          width: isMobile ? 'calc(100% - 24px)' : '650px',
          padding: '36px 24px 24px 24px',
        }}
      >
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
              fontSize: isMobile ? 24 : 30,
              textAlign: 'center',
              fontWeight: 600,
            }}
          >
            Let’s Create Your Account.
          </Typography>
          <Typography
            sx={{
              fontSize: isMobile ? 24 : 30,
              textAlign: 'center',
            }}
            color={NewColors().textSecondary}
          >
            Sign up for free and get started quickly.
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

        <Grid sx={{ paddingTop: '8px !important' }} size={12}>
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

        <Grid sx={{ paddingTop: '8px !important' }} size={12}>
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

          <TextField
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <EmailOutlinedIcon fontSize="small" color="primary" />
                  </InputAdornment>
                ),
              },
            }}
            placeholder="Email Address"
            autoComplete="off"
            value={userEmail}
            size="small"
            fullWidth
            disabled
          />
        </Grid>

        <Grid sx={{ paddingTop: '8px !important' }} spacing={1} container size={12}>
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
              fieldName="repeatPassword"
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
      </Box>
    </Box>
  );
};
