import CancelOutlinedIcon from '@mui/icons-material/CancelOutlined';
import { Typography, Button, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';

import { enterSx, failSx } from '/src/common/motion';
import { NewColors } from '/src/globalStyles/colors';

const AuthenticationsPaymentFail = () => {
  const navigate = useNavigate();

  useEffect(() => {
    setTimeout(() => {
      navigate('/authentications');
    }, 8000);
  }, []);

  const handleDoneClick = () => {
    navigate('/authentications');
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
          ...enterSx('fadeUp', { delay: 0.08 }),
          justifyContent: 'center',
          flexDirection: 'column',
          alignItems: 'center',
          display: 'flex',
        }}
      >
        <Box
          sx={{
            ...failSx(),
            backgroundColor: NewColors().invalid,
            justifyContent: 'center',
            alignItems: 'center',
            borderRadius: '50%',
            padding: '16px',
            display: 'flex',
            height: '70px',
            width: '70px',
          }}
        >
          <CancelOutlinedIcon sx={{ height: '40px', color: 'white', width: '40px' }} />
        </Box>
        <Typography
          sx={{
            fontWeight: 300,
            fontSize: 48,
          }}
          color={NewColors().invalid}
        >
          Oh No!
        </Typography>
        <Typography
          sx={{
            fontWeight: 300,
            fontSize: 28,
          }}
        >
          Payment failed
        </Typography>
        <Typography
          sx={{
            fontWeight: 300,
            fontSize: 22,
          }}
        >
          Unfortunately something went wrong. Please try again.
        </Typography>
        <Button
          sx={{ width: '120px', mt: '28px' }}
          onClick={handleDoneClick}
          variant="contained"
          color="primary"
          size="small"
        >
          Try again
        </Button>
      </Box>
    </Box>
  );
};

export default AuthenticationsPaymentFail;
