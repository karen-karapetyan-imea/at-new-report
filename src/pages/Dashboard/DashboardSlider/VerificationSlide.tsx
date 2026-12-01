import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { ShieldCheckIcon } from '@phosphor-icons/react';
import { Typography, Button, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';

import BackgroundImage from '../../../assets/images/dashboard_verification.svg';

import { useArtyContext } from '/src/Contexts/ArtyContext';

export const VerificationSlide = () => {
  const { isMobile } = useArtyContext();

  const navigate = useNavigate();

  const handelNavigateVerifications = () => {
    navigate('/verifications');
  };

  return (
    <Box
      sx={{
        height: isMobile ? '160px' : '280px',
        padding: isMobile ? '12px' : '24px',
        gap: isMobile ? '4px' : '12px',
        flexDirection: 'column',
        position: 'relative',
        borderRadius: '16px',
        overflow: 'hidden',
        minWidth: '100%',
        display: 'flex',
      }}
    >
      <img
        style={{ position: 'absolute', minWidth: '100%', height: 'auto', zIndex: -1, left: '0', top: '0' }}
        src={BackgroundImage}
        loading="lazy"
        alt=""
      />
      <Box sx={{ alignItems: 'center', display: 'flex', width: '100%', gap: '16px' }}>
        <Box
          sx={{
            height: isMobile ? '20px' : '40px',
            width: isMobile ? '20px' : '40px',
            backgroundColor: '#FFFFFF33',
            justifyContent: 'center',
            borderRadius: '12px',
            alignItems: 'center',
            display: 'flex',
          }}
        >
          <ShieldCheckIcon size={isMobile ? 12 : 22} color="white" />
        </Box>
        <Box
          sx={{
            background: 'linear-gradient(90deg, rgba(255, 255, 255, 0.5) 0%, rgba(0, 0, 0, 0) 100%)',
            height: '2px',
            width: '70%',
          }}
        />
      </Box>
      <Typography
        sx={{
          fontWeight: isMobile ? 500 : 700,
          fontSize: isMobile ? 20 : 36,
          color: '#FFFFFF',
        }}
      >
        Transaction Verification
      </Typography>
      <Typography
        sx={{
          width: isMobile ? 'calc(100% - 20px )' : '690px',
          fontSize: isMobile ? 8 : 16,
          color: '#E2E8F0',
          fontWeight: 400,
        }}
      >
        Secure your art transactions with blockchain-powered verification. Build trust and transparency in
        every deal.
      </Typography>

      <Button
        sx={{ width: 'max-content', mt: '8px' }}
        onClick={handelNavigateVerifications}
        size={isMobile ? 'small' : 'large'}
        endIcon={<ArrowForwardIcon />}
        variant="contained"
        color="success"
      >
        View Verifications
      </Button>
    </Box>
  );
};
