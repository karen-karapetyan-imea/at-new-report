import { Typography, Button, Box } from '@mui/material';
import React from 'react';

import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';

export const SupportSection = () => {
  const { isMobile } = useArtyContext();

  const handleSchedule = () => {
    window.open(
      'https://calendly.com/artytraders/explore-art-investment-opportunities',
      '_blank',
      'noreferrer',
    );
  };

  const handleContact = () => {
    window.open('https://artytraders.com/contact-us/', '_blank', 'noreferrer');
  };

  return (
    <Box
      sx={{
        backgroundColor: NewColors().cardBackground,
        padding: isMobile ? '12px' : '24px',
        ...BoxShadowStyles,
        gap: isMobile ? '6px' : '12px',
        flexDirection: 'column',
        alignItems: 'center',
        display: 'flex',
      }}
    >
      <Typography
        sx={{
          fontWeight: isMobile ? 600 : 700,
          fontSize: isMobile ? 18 : 22,
          textAlign: 'center',
        }}
      >
        Need Support to Scale and Sell Your Artworks?
      </Typography>
      <Typography
        sx={{
          fontSize: isMobile ? 12 : 16,
          textAlign: 'center',
          fontWeight: 400,
        }}
        color={NewColors().textSecondary}
      >
        Our team of art market specialists is ready to assist you
      </Typography>
      <Box
        sx={{
          flexDirection: isMobile ? 'column' : '',
          justifyContent: 'center',
          alignItems: 'center',
          display: 'flex',
          width: '100%',
          gap: '16px',
          mt: '12px',
          mb: '12px',
        }}
      >
        <Button onClick={handleContact} variant="contained" color="success">
          Contact Support
        </Button>
        <Button onClick={handleSchedule} variant="contained">
          Schedule Consultation
        </Button>
      </Box>

      <Typography
        sx={{
          fontWeight: 400,
          fontSize: 14,
        }}
        color={NewColors().textSecondary}
      >
        support@artytraders.com
      </Typography>
    </Box>
  );
};
