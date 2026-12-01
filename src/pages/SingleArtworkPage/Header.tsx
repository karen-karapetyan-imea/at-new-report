import { Typography, IconButton, Box } from '@mui/material';
import { CaretLeftIcon } from '@phosphor-icons/react';
import { useNavigate } from 'react-router-dom';

import { useArtyContext } from '/src/Contexts/ArtyContext';
import { staggerChildrenSx } from '/src/common/motion';
import { NewColors } from '/src/globalStyles/colors';

export const Header = () => {
  const { isMobile } = useArtyContext();

  const navigate = useNavigate();

  const handleGoToCollections = () => {
    navigate(-1);
  };

  return (
    <Box sx={{ alignItems: 'center', display: 'flex', gap: '8px' }}>
      <IconButton
        sx={{
          color: NewColors().textSecondary,
        }}
        onClick={handleGoToCollections}
        aria-label="Go back"
        size="small"
      >
        <CaretLeftIcon size={22} />
      </IconButton>
      <Box sx={{ ...staggerChildrenSx('slideRight', 0.1), flexDirection: 'column', display: 'flex' }}>
        <Typography
          sx={{
            fontWeight: isMobile ? 600 : 700,
            fontSize: isMobile ? 16 : 20,
          }}
        >
          Artwork Valuation Report
        </Typography>
        <Typography
          sx={{
            fontSize: isMobile ? 12 : 14,
            fontWeight: 400,
          }}
          color={NewColors().textSecondary}
        >
          Confidential Valuation Dossier
        </Typography>
      </Box>
    </Box>
  );
};
