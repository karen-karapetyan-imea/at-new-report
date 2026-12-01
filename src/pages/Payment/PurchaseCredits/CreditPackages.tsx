import { CurrencyDollarIcon, CheckCircleIcon } from '@phosphor-icons/react';
import { Typography, Button, Box } from '@mui/material';
import { toast } from 'react-toastify';
import { useState } from 'react';

import { PaymentOptionType } from '../constants';

import { CommonDialog } from '/src/common/components/UI-Components/CommonDialog';
import { useOrganizationContext } from '/src/Contexts/OrganizationContext';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { buyCredits } from '/src/services/paymentService';
import { NewColors } from '/src/globalStyles/colors';
import { enterSx } from '/src/common/motion';

type Props = { options: PaymentOptionType[] | undefined };

export const CreditPackages = ({ options }: Props) => {
  const [isLoading, setIsLoading] = useState(false);
  const [isOpenDialog, setIsOpenDialog] = useState(false);
  const [selectedOption, setSelectedOption] = useState<null | PaymentOptionType>(null);

  const { setUserInfo, userInfo } = useOrganizationContext();
  const { isMobile } = useArtyContext();

  const handleOpenDialog = (option: PaymentOptionType) => {
    setIsOpenDialog(true);
    setSelectedOption(option);
  };

  const handleCloseDialog = () => {
    setIsOpenDialog(false);
    setSelectedOption(null);
  };

  const handleBuyCredits = async () => {
    setIsLoading(true);
    try {
      const { data } = await buyCredits({
        success_url: window.location.href + '/success',
        cancel_url: window.location.href + '/fail',
        pack: selectedOption?.credits,
        custom_credits: undefined,
      });
      if (data.url) {
        window.location.href = data.url;
      }
      setUserInfo({ ...userInfo, credits: userInfo.credits + selectedOption?.credits });
      toast.success('Success');
    } catch (error) {
      console.error(error);
      toast.error('Fail');
    } finally {
      setIsLoading(false);
      setIsOpenDialog(false);
      setSelectedOption(null);
    }
  };

  return (
    <Box
      sx={{ flexWrap: isMobile ? 'wrap' : '', justifyContent: 'space-between', display: 'flex', gap: '16px' }}
    >
      {options?.map((option, index) => {
        return (
          <Box
            sx={{
              '&:hover': {
                boxShadow: `0px 0px 10px 0px ${NewColors().primary + 60}`,
                border: `1px solid ${NewColors().primary}`,
              },
              '@media (hover: hover) and (prefers-reduced-motion: no-preference)': {
                '&:hover': { transform: 'translateY(-2px)' },
              },
              ...enterSx('fadeUp', { index }),
              boxShadow: option.best_value
                ? `0px 0px 10px 0px ${NewColors().primary + 40}`
                : '0px 0px 10px 0px #6b728038',
              border: option.best_value ? `1px solid ${NewColors().primary + 50}` : `1px solid #6b728038`,
              transition: 'box-shadow 0.25s, border 0.25s, transform 0.25s',
              backgroundColor: NewColors().cardBackground,
              width: isMobile ? '47%' : '25%',
              flexDirection: 'column',
              borderRadius: '16px',
              position: 'relative',
              padding: '12px',
              display: 'flex',
            }}
            key={option.credits}
          >
            {option.best_value && (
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
                  Popular
                </Typography>
              </Box>
            )}
            <Typography
              sx={{
                fontSize: isMobile ? 20 : 36,
                fontWeight: 700,
              }}
            >
              {option.credits}
            </Typography>
            <Typography
              sx={{
                mb: isMobile ? '4px' : '12px',
                fontSize: isMobile ? 10 : 14,
                fontWeight: 400,
              }}
              color={NewColors().textSecondary}
            >
              Credits
            </Typography>
            <Typography
              sx={{
                fontSize: isMobile ? 20 : 42,
                fontWeight: 700,
              }}
              color={NewColors().alternativeColor}
            >
              ${option.price_cents / 100}
            </Typography>
            <Box sx={{ alignItems: 'center', display: 'flex', gap: '6px' }}>
              <CheckCircleIcon color={NewColors().alternativeColor} size={isMobile ? 14 : 16} weight="fill" />
              <Typography
                sx={{
                  fontSize: isMobile ? 10 : 12,
                  fontWeight: 400,
                  marginY: '16px',
                }}
              >
                ${(option.price_cents / option.credits / 100).toFixed(3)} per credit
              </Typography>
            </Box>
            <Button
              color={option.best_value ? 'primary' : 'success'}
              onClick={() => handleOpenDialog(option)}
              variant="contained"
            >
              Purchase
            </Button>
          </Box>
        );
      })}

      <CommonDialog
        dialogContent={
          <Typography
            sx={{
              fontWeight: 500,
              fontSize: 14,
            }}
          >
            You are about to purchase {selectedOption?.credits} credits.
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
