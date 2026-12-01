import { CurrencyDollarIcon, CheckCircleIcon } from '@phosphor-icons/react';
import { Typography, Slider, Button, Box } from '@mui/material';
import { toast } from 'react-toastify';
import { useState } from 'react';

import { VolumePricing } from './VolumePricing';
import { LargeVolumeType } from '../constants';

import { CommonDialog } from '/src/common/components/UI-Components/CommonDialog';
import { useOrganizationContext } from '/src/Contexts/OrganizationContext';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { buyCredits } from '/src/services/paymentService';
import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';

type Props = { largeVolumeData: LargeVolumeType | undefined };

export const HighVolumeCredit = ({ largeVolumeData }: Props) => {
  const [sliderValue, setSliderValue] = useState(5000);
  const [isLoading, setIsLoading] = useState(false);
  const [isOpenDialog, setIsOpenDialog] = useState(false);

  const { setUserInfo, userInfo } = useOrganizationContext();
  const { isMobile } = useArtyContext();

  const handleOpenDialog = () => {
    setIsOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setIsOpenDialog(false);
  };

  const handleBuyCredits = async () => {
    setIsLoading(true);
    try {
      const { data } = await buyCredits({
        success_url: window.location.href + '/success',
        cancel_url: window.location.href + '/fail',
        custom_credits: sliderValue,
        pack: undefined,
      });
      if (data.url) {
        window.location.href = data.url;
      }
      setUserInfo({ ...userInfo, credits: userInfo.credits + sliderValue });
      toast.success('Success');
    } catch (error) {
      console.error(error);
      toast.error('Fail');
    } finally {
      setIsLoading(false);
      setIsOpenDialog(false);
    }
  };

  const handleChange = (event: any, newValue: number) => {
    setSliderValue(newValue);
  };

  const marks = [
    {
      label: `${largeVolumeData?.min_credits}`,
      value: largeVolumeData!.min_credits,
    },
    {
      label: `${(largeVolumeData!.min_credits + largeVolumeData!.max_credits) / 2}`,
      value: (largeVolumeData!.min_credits + largeVolumeData!.max_credits) / 2,
    },

    {
      label: `${largeVolumeData?.max_credits}`,
      value: largeVolumeData!.max_credits,
    },
  ];

  const tierPerSliderValue = largeVolumeData?.tiers.find(
    (tier) => tier.min_credits <= sliderValue && tier.max_credits >= sliderValue,
  );

  return (
    <Box
      sx={{
        width: '100%',
        mt: '24px',
      }}
    >
      <Box sx={{ flexDirection: 'column', display: 'flex' }}>
        <Typography
          sx={{
            fontSize: isMobile ? 14 : 18,
            fontWeight: 700,
          }}
        >
          High Volume Credit Packages
        </Typography>
        <Typography
          sx={{
            fontSize: isMobile ? 10 : 12,
          }}
          color={NewColors().textSecondary}
        >
          Need more credits? Purchase between 1,000 and 50,000 credits with volume discounts.
        </Typography>
      </Box>

      <Box
        sx={{
          flexDirection: isMobile ? 'column' : 'row',
          display: 'flex',
          width: '100%',
          gap: '12px',
          mt: '12px',
        }}
      >
        <Box
          sx={{
            width: isMobile ? '100%' : '60%',
            ...BoxShadowStyles,
            backgroundColor: NewColors().cardBackground,
            padding: '12px',
          }}
        >
          <Box sx={{ justifyContent: 'space-between', display: 'flex' }}>
            <Box sx={{ flexDirection: 'column', display: 'flex' }}>
              <Typography
                sx={{
                  fontWeight: isMobile ? 400 : 500,
                  fontSize: isMobile ? 12 : 14,
                }}
              >
                Number of Credits:
              </Typography>
              <Typography
                sx={{
                  fontWeight: isMobile ? 500 : 700,
                  fontSize: isMobile ? 12 : 14,
                }}
              >
                {sliderValue}
              </Typography>
            </Box>
            <VolumePricing tiers={largeVolumeData!.tiers} />
          </Box>
          <Box
            sx={{
              ml: isMobile ? '12px' : '12px',
              mt: isMobile ? '24px' : '48px',
              width: 'calc(100% - 36px)',
            }}
          >
            <Slider
              sx={{
                '& .MuiSlider-thumb': {
                  '&:focus, &:hover, &.Mui-active, &.Mui-focusVisible': {
                    boxShadow: 'inherit',
                  },
                  backgroundColor: NewColors().primary,
                  border: '2px solid currentColor',
                  height: 20,
                  width: 20,
                },
                height: 10,
                mb: '0px',
              }}
              step={largeVolumeData?.step}
              valueLabelDisplay="off"
              onChange={handleChange}
              value={sliderValue}
              marks={marks}
              size="medium"
              max={50000}
              min={1000}
            />
          </Box>
        </Box>
        <Box
          sx={{
            width: isMobile ? '100%' : '40%',
            ...BoxShadowStyles,
            backgroundColor: NewColors().cardBackground,
            padding: '12px',
          }}
        >
          <Typography
            sx={{
              fontSize: isMobile ? 10 : 12,
              fontWeight: 700,
            }}
            color={NewColors().textSecondary}
          >
            Total Price
          </Typography>
          <Typography
            sx={{
              fontSize: isMobile ? 24 : 36,
              fontWeight: 700,
            }}
            color={NewColors().alternativeColor}
          >
            ${(tierPerSliderValue!.price_per_credit_cents * sliderValue) / 100}
          </Typography>
          <Box sx={{ alignItems: 'center', display: 'flex', gap: '6px' }}>
            <CheckCircleIcon color={NewColors().alternativeColor} weight="fill" size={16} />
            <Typography
              sx={{
                fontSize: isMobile ? 12 : 14,
                fontWeight: 400,
              }}
            >
              ${tierPerSliderValue!.price_per_credit_cents / 100} per credit
            </Typography>
          </Box>

          <Button onClick={handleOpenDialog} variant="contained" sx={{ mt: '16px' }} fullWidth>
            Purchase {sliderValue} Credits
          </Button>
        </Box>
      </Box>
      <CommonDialog
        dialogContent={
          <Typography
            sx={{
              fontWeight: 500,
              fontSize: 14,
            }}
          >
            You are about to purchase {sliderValue} credits.
          </Typography>
        }
        dialogTitle={
          <Typography
            sx={{
              fontWeight: 700,
              fontSize: 18,
            }}
          >
            Confirm Credit Purchase
          </Typography>
        }
        confirmText={isMobile ? 'Confirm' : 'Confirm Purchase'}
        handleCloseDialog={handleCloseDialog}
        confirmIcon={<CurrencyDollarIcon />}
        confirmAction={handleBuyCredits}
        isOpenDialog={isOpenDialog}
        isLoading={isLoading}
        buttonColor="primary"
        cancelText="Cancel"
      />
    </Box>
  );
};
