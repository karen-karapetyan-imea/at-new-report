import CheckCircleOutlineRoundedIcon from '@mui/icons-material/CheckCircleOutlineRounded';
import { Typography, Button, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';

import { celebrateSx, enterSx } from '/src/common/motion';
import { NewColors } from '/src/globalStyles/colors';

const AuthenticationsPaymentSuccess = () => {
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
            ...celebrateSx(NewColors().alternativeColor),
            backgroundColor: NewColors().alternativeColor,
            justifyContent: 'center',
            alignItems: 'center',
            borderRadius: '50%',
            padding: '16px',
            display: 'flex',
            height: '70px',
            width: '70px',
          }}
        >
          <CheckCircleOutlineRoundedIcon sx={{ height: '40px', color: 'white', width: '40px' }} />
        </Box>
        <Typography
          sx={{
            fontWeight: 300,
            fontSize: 48,
          }}
          color={NewColors().alternativeColor}
        >
          Success
        </Typography>
        <Typography
          sx={{
            fontWeight: 300,
            fontSize: 28,
          }}
        >
          Your payment has been processed successfully
        </Typography>
        <Typography
          sx={{
            fontWeight: 300,
            fontSize: 22,
          }}
        >
          You'll be redirected to the Authentications page or click the button below
        </Typography>
        <Button
          sx={{ width: '120px', mt: '28px' }}
          onClick={handleDoneClick}
          variant="contained"
          color="primary"
          size="small"
        >
          Done
        </Button>
      </Box>
    </Box>
  );
};

export default AuthenticationsPaymentSuccess;
