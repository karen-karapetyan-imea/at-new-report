import { CurrencyDollarIcon, ImageSquareIcon, StorefrontIcon, TrendUpIcon } from '@phosphor-icons/react';
import { Typography, Button, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';

import { PortfolioValueType } from './constants';

import { AnimatedNumber, enterSx } from '/src/common/motion';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';
import { formatNumber } from '/src/utils';

const formatWholeDollars = (value: number) => formatNumber(value.toFixed(0));

type Props = { portfolioValue: PortfolioValueType; isEmpty: boolean };

export const PortfolioSection = ({ portfolioValue, isEmpty }: Props) => {
  const { isMobile } = useArtyContext();

  const navigate = useNavigate();

  const handleOpenMarketplace = () => {
    window.open('https://artytraders.com/explore-artworks/', '_blank', 'noreferrer');
  };

  const handelNavigateArtworks = () => {
    navigate('/artworks');
  };

  return (
    <Box
      sx={{
        ...enterSx('fadeUp', { delay: 0.2 }),
        width: isMobile ? '100%' : '50%',
        flexDirection: 'column',
        padding: '12px',
        ...BoxShadowStyles,
        display: 'flex',
      }}
    >
      <Box
        sx={{
          justifyContent: 'space-between',
          alignItems: 'center',
          display: 'flex',
          width: '100%',
        }}
      >
        <Typography
          sx={{
            fontSize: isMobile ? 18 : 20,
            fontWeight: 600,
          }}
        >
          Portfolio Value
        </Typography>
        <TrendUpIcon color={isEmpty ? NewColors().textSecondary : NewColors().alternativeColor} size={24} />
      </Box>
      {isEmpty ? (
        <Box
          sx={{
            height: 'calc(100% - 36px)',
            justifyContent: 'center',
            flexDirection: 'column',
            alignItems: 'center',
            display: 'flex',
            width: '100%',
          }}
        >
          <Box
            sx={{
              backgroundColor: NewColors().borderColor,
              height: isMobile ? '48px' : '64px',
              width: isMobile ? '48px' : '64px',
              justifyContent: 'center',
              alignItems: 'center',
              borderRadius: '50%',
              display: 'flex',
              mt: '12px',
              mb: '12px',
            }}
          >
            <CurrencyDollarIcon color={NewColors().textSecondary} size={isMobile ? 24 : 36} />
          </Box>
          <Typography
            sx={{
              fontSize: isMobile ? 16 : 20,
              fontWeight: 700,
            }}
          >
            No Portfolio Value Yet
          </Typography>
          <Typography
            sx={{
              width: isMobile ? '90%' : '70%',
              fontSize: isMobile ? 12 : 16,
              textAlign: 'center',
              fontWeight: 400,
            }}
            color={NewColors().textSecondary}
          >
            Start building your art portfolio by adding artworks and getting them evaluated
          </Typography>
          <Box
            sx={{
              flexDirection: isMobile ? 'column' : '',
              mt: isMobile ? '32px' : '24px',
              justifyContent: 'center',
              display: 'flex',
              width: '100%',
              gap: '12px',
            }}
          >
            <Button
              sx={{ width: isMobile ? '100%' : 'max-content' }}
              startIcon={<ImageSquareIcon size={18} />}
              onClick={handelNavigateArtworks}
              variant="contained"
              color="success"
              fullWidth
            >
              Add Artworks
            </Button>
            <Button
              sx={{ width: isMobile ? '100%' : 'max-content' }}
              startIcon={<StorefrontIcon size={18} />}
              onClick={handleOpenMarketplace}
              variant="contained"
              fullWidth
            >
              Browse Marketplace
            </Button>
          </Box>
        </Box>
      ) : (
        <>
          <Typography
            sx={{
              mt: isMobile ? '12px' : '24px',
              mb: isMobile ? '24px' : '26px',
              fontSize: isMobile ? 20 : 36,
              fontWeight: 700,
            }}
          >
            $<AnimatedNumber value={portfolioValue.allPortfolioValue} format={formatWholeDollars} />
          </Typography>
          <Box
            sx={{
              borderBottom: `1px solid ${NewColors().borderColor}`,
              justifyContent: 'space-between',
              alignItems: 'center',
              display: 'flex',
              width: '100%',
              pb: '12px',
            }}
          >
            <Typography
              sx={{
                fontSize: isMobile ? 12 : 14,
                fontWeight: 400,
              }}
              color={NewColors().textSecondary}
            >
              Average Artwork Value
            </Typography>
            <Typography
              sx={{
                fontSize: isMobile ? 12 : 14,
                fontWeight: 600,
              }}
            >
              $<AnimatedNumber value={portfolioValue.avgArtworkValue} format={formatWholeDollars} />
            </Typography>
          </Box>
          <Box
            sx={{
              borderBottom: `1px solid ${NewColors().borderColor}`,
              justifyContent: 'space-between',
              alignItems: 'center',
              display: 'flex',
              width: '100%',
              pb: '12px',
              pt: '12px',
            }}
          >
            <Typography
              sx={{
                fontSize: isMobile ? 12 : 14,
                fontWeight: 400,
              }}
              color={NewColors().textSecondary}
            >
              Top Performing Artist
            </Typography>
            <Typography
              sx={{
                fontSize: isMobile ? 12 : 14,
                fontWeight: 600,
              }}
            >
              {portfolioValue.topPerformingArtist}
            </Typography>
          </Box>
          <Box
            sx={{
              justifyContent: 'space-between',
              alignItems: 'center',
              display: 'flex',
              width: '100%',
              pb: '12px',
              pt: '12px',
            }}
          >
            <Typography
              sx={{
                fontSize: isMobile ? 12 : 14,
                fontWeight: 400,
              }}
              color={NewColors().textSecondary}
            >
              Most Valuable Piece
            </Typography>
            <Typography
              sx={{
                fontSize: isMobile ? 12 : 14,
                fontWeight: 600,
              }}
            >
              {portfolioValue.mostValuablePiece}
            </Typography>
          </Box>
        </>
      )}
    </Box>
  );
};
