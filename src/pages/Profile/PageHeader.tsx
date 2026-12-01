import { Typography, Box } from '@mui/material';

import { useArtyContext } from '/src/Contexts/ArtyContext';

export const PageHeader = () => {
  const { isMobile } = useArtyContext();

  return (
    <Box
      sx={{
        justifyContent: 'space-between',
        padding: '12px 12px 24px 12px',
        alignItems: 'center',
        display: 'flex',
      }}
    >
      <Typography
        sx={{
          fontWeight: isMobile ? 600 : 700,
          fontSize: isMobile ? 16 : 20,
        }}
      >
        Profile Page
      </Typography>
    </Box>
  );
};
