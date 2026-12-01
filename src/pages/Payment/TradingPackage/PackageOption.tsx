import { CircularProgress, useMediaQuery, Typography, useTheme, Button, Box } from '@mui/material';
import MonetizationOnOutlinedIcon from '@mui/icons-material/MonetizationOnOutlined';
import { CheckCircleIcon } from '@phosphor-icons/react';
import { toast } from 'react-toastify';
import { useState } from 'react';

import { TradingPackageOptionsData, TradingPackageOptionsType } from '../constants';

import { subscribeTradingPackage } from '/src/services/paymentService';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { cardHoverSx, enterSx } from '/src/common/motion';
import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';
import { stringCapitalize } from '/src/utils';

type Props = { option: TradingPackageOptionsType; index: number };

export const PackageOption = ({ option, index }: Props) => {
  const [isLoading, setIsLoading] = useState(false);
  const { isMobile } = useArtyContext();
  const theme = useTheme();

  const handleSubscribe = async () => {
    setIsLoading(true);
    try {
      const { data } = await subscribeTradingPackage({
        success_url: window.location.href + '/success',
        cancel_url: window.location.href + '/fail',
        plan_id: option.id,
      });
      setIsLoading(false);
      if (data.url) {
        window.location.href = data.url;
      }
      toast.success('Success');
    } catch (error) {
      console.error(error);
      setIsLoading(false);
      toast.error('Fail');
    }
  };
  const isTablet = useMediaQuery(theme.breakpoints.down('lg'));

  return (
    <Box
      sx={{
        width: isMobile ? '100%' : '33%',
        flexDirection: 'column',
        ...BoxShadowStyles,
        ...cardHoverSx(),
        ...enterSx('fadeUp', { index }),
        overflow: 'hidden',
        display: 'flex',
      }}
    >
      <Box
        sx={{
          backgroundColor: TradingPackageOptionsData[index].color + 20,
          flexDirection: 'column',
          position: 'relative',
          display: 'flex',
          padding: '12px',
          width: '100%',
        }}
      >
        <Box sx={{ alignItems: 'center', display: 'flex', gap: '6px' }}>
          {TradingPackageOptionsData[index].icon}
          <Typography
            sx={{
              fontWeight: 500,
              fontSize: 16,
            }}
            color={NewColors().primary}
          >
            {stringCapitalize(option.name)}
          </Typography>
        </Box>
        <Typography
          sx={{
            fontSize: isTablet || isMobile ? 12 : 16,
            fontWeight: 500,
          }}
          color={NewColors().textSecondary}
        >
          {option.description}
        </Typography>
        {option.is_popular && (
          <Box
            sx={{
              backgroundColor: NewColors().primary,
              position: 'absolute',
              padding: '4px 12px',
              borderRadius: '6px',
              right: '8px',
              top: '8px',
              zIndex: 1,
            }}
          >
            <Typography
              sx={{
                color: '#FFFFFF',
                fontWeight: 700,
                fontSize: 8,
              }}
            >
              POPULAR
            </Typography>
          </Box>
        )}
        {option.is_current && (
          <Box
            sx={{
              backgroundColor: TradingPackageOptionsData[index].color,
              position: 'absolute',
              padding: '4px 12px',
              borderRadius: '6px',
              right: '8px',
              top: '36px',
              zIndex: 1,
            }}
          >
            <Typography
              sx={{
                color: '#FFFFFF',
                fontWeight: 700,
                fontSize: 8,
              }}
            >
              CURRENT
            </Typography>
          </Box>
        )}
      </Box>

      <Box
        sx={{
          backgroundColor: NewColors().cardBackground,
          flexDirection: 'column',
          display: 'flex',
          padding: '12px',
          width: '100%',
        }}
      >
        <Typography
          sx={{
            fontSize: isMobile ? 24 : 30,
            fontWeight: 700,
            mb: '4px',
          }}
          component={'span'}
        >
          ${option.price_cents / 100}
          <Typography
            sx={{
              fontSize: isMobile ? 16 : 18,
              fontWeight: 400,
            }}
            color={NewColors().textSecondary}
            component={'span'}
          >
            /month
          </Typography>
        </Typography>
        <Typography
          sx={{
            fontSize: isMobile ? 12 : 14,
            fontWeight: 600,
            mb: '16px',
          }}
          color={NewColors().alternativeColor}
        >
          Track {option.artwork_limit} artworks
        </Typography>
        {option.benefits.map((benefit) => {
          return (
            <Box sx={{ alignItems: 'center', display: 'flex', gap: '6px', mb: '6px' }} key={benefit}>
              <CheckCircleIcon color={NewColors().alternativeColor} weight="fill" size={12} />
              <Typography
                sx={{
                  fontSize: isTablet || isMobile ? 10 : 12,
                  fontWeight: 400,
                }}
              >
                {benefit}
              </Typography>
            </Box>
          );
        })}
        <Button
          endIcon={
            isLoading ? <CircularProgress color="inherit" size={20} /> : <MonetizationOnOutlinedIcon />
          }
          // @ts-ignore
          color={TradingPackageOptionsData[index].buttonColor}
          sx={{
            mt: '12px',
          }}
          disabled={isLoading || option.is_current}
          onClick={handleSubscribe}
          variant="contained"
        >
          Select {stringCapitalize(option.name)}
        </Button>
      </Box>
    </Box>
  );
};
