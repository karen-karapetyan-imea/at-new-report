import { Typography, Box } from '@mui/material';

import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';

export const ModalHeader = () => {
  const { isMobile } = useArtyContext();

  return (
    <Box
      sx={{
        borderBottom: `1px solid ${NewColors().borderColor}`,
        flexDirection: 'column',
        padding: '12px',
        display: 'flex',
      }}
    >
      <Typography
        sx={{
          fontSize: isMobile ? 14 : 18,
          fontWeight: 600,
        }}
      >
        Add ownership or artwork-related documents.
      </Typography>
    </Box>
  );
};
