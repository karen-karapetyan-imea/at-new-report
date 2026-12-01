import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { Typography, Button, Box } from '@mui/material';
import { StorefrontIcon } from '@phosphor-icons/react';

import BackgroundImage from '../../../assets/images/dashboard_marketplace.svg';

import { useArtyContext } from '/src/Contexts/ArtyContext';

export const MarketplaceSlid = () => {
  const { isMobile } = useArtyContext();

  const handleOpenMarketplace = () => {
    window.open('https://artytraders.com/explore-artworks/', '_blank', 'noreferrer');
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
          <StorefrontIcon size={isMobile ? 12 : 22} color="white" />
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
        Explore the Marketplace
      </Typography>
      <Typography
        sx={{
          width: isMobile ? 'calc(100% - 20px )' : '690px',
          fontSize: isMobile ? 8 : 16,
          color: '#E2E8F0',
          fontWeight: 400,
        }}
      >
        Discover curated artworks and collectibles from leading galleries, artists, and collectors worldwide.
      </Typography>
      <Button
        sx={{ width: 'max-content', mt: '8px' }}
        size={isMobile ? 'small' : 'large'}
        onClick={handleOpenMarketplace}
        endIcon={<ArrowForwardIcon />}
        variant="contained"
        color="success"
      >
        Visit Marketplace
      </Button>
    </Box>
  );
};
