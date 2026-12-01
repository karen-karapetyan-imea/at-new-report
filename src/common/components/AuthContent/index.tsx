import { useMediaQuery, IconButton, useTheme, Grid, Box } from '@mui/material';
import { SunDimIcon, MoonIcon } from '@phosphor-icons/react';
import { ReactElement } from 'react';

import { AuthBackground } from '/src/assets/images/AuthBackground';
import { useThemeContext } from '/src/Contexts/ThemeContext';
import { DURATION, enterSx } from '/src/common/motion';
import { NewColors } from '/src/globalStyles/colors';

type Props = {
  form: ReactElement;
};

const AuthContentStyles = {
  '@media (max-width: 900px)': {
    height: 'max-content',
    flexWrap: 'wrap',
  },
  justifyContent: 'space-around',
  alignItems: 'center',
  position: 'relative',
  overflow: 'auto',
  display: 'flex',
  height: '100vh',
  width: '100%',
};

export const AuthContent = ({ form }: Props) => {
  const { toggleColorModeSmoothly, colorMode } = useThemeContext();
  const theme = useTheme();

  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const handleChangeTheme = () => {
    toggleColorModeSmoothly();
  };

  return (
    <Box sx={AuthContentStyles}>
      <Box
        sx={{
          '@media (max-width: 900px)': {
            width: '100%',
          },
          backgroundColor: NewColors().mineBackground,
          justifyContent: 'center',
          alignItems: 'center',
          position: 'relative',
          display: 'flex',
          height: '100%',
          width: '50%',
        }}
      >
        <IconButton
          sx={{
            color: NewColors().textSecondary,
            position: 'absolute',
            ...(isMobile ? { right: '12px' } : { left: '12px' }),
            top: '12px',
          }}
          onClick={handleChangeTheme}
          size="small"
        >
          {colorMode === 'dark' ? (
            <SunDimIcon color={NewColors().textSecondary} size={24} />
          ) : (
            <MoonIcon color={NewColors().textSecondary} size={24} />
          )}
        </IconButton>
        <Grid
          sx={{
            '@media (max-width: 900px)': {
              p: '56px 24px 24px 24px',
              width: '100%',
            },
            ...enterSx('fadeUp', { duration: DURATION.modal }),
            paddingX: '24px',
            width: '70%',
          }}
          spacing={1}
          container
          size={10}
        >
          {form}
        </Grid>
      </Box>
      <Box
        sx={{
          '@media (max-width: 900px)': {
            height: '1200px',
            width: '100%',
          },
          '@media (max-width: 500px)': {
            height: '1200px',
            width: '100%',
          },
          '@media (max-width: 700px)': {
            height: '400px',
            width: '100%',
          },
          backgroundColor: NewColors().mineBackground,
          overflow: 'hidden',
          height: '100%',
          width: '50%',
        }}
      >
        <AuthBackground />
      </Box>
    </Box>
  );
};
