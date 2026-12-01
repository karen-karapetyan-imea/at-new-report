import { LockSimpleIcon } from '@phosphor-icons/react';
import { Typography, Box } from '@mui/material';
import { format } from 'date-fns';

import { useSingleVerificationContext } from '/src/Contexts/SingleVerificationContext';
import { PaymentMethodOptions } from '/src/pages/VerificationsPage/constants';
import { NewColors } from '/src/globalStyles/colors';

export const SaleSection = () => {
  const { setActiveStep, step2Data } = useSingleVerificationContext();

  const handleGoStep2 = () => {
    setActiveStep(2);
  };

  return (
    <Box
      sx={{
        flexDirection: 'column',
        display: 'flex',
      }}
    >
      <Box sx={{ justifyContent: 'space-between', alignItems: 'center', display: 'flex', width: '100%' }}>
        <Typography
          sx={{
            fontWeight: 500,
            fontSize: 14,
          }}
          component={'span'}
        >
          The sale
        </Typography>
        <Typography
          sx={{
            '&:hover': { color: 'white' },
            transition: 'color 0.3s ease',
            textDecoration: 'underline',
            cursor: 'pointer',
            fontWeight: 500,
            fontSize: 14,
          }}
          color={NewColors().textSecondary}
          onClick={handleGoStep2}
          component={'span'}
        >
          Edit
        </Typography>
      </Box>
      <Box sx={{ display: 'flex', width: '100%', gap: '6px', mt: '12px' }}>
        <Box sx={{ flexDirection: 'column', display: 'flex', width: '50%', gap: '12px' }}>
          <Box sx={{ flexDirection: 'column', display: 'flex', gap: '4px' }}>
            <Typography
              sx={{
                fontSize: 12,
              }}
              color={NewColors().textSecondary}
            >
              Sale price
            </Typography>
            <Typography
              sx={{
                fontSize: 14,
              }}
            >
              {step2Data?.currency} {step2Data?.price}
            </Typography>
          </Box>

          <Box sx={{ flexDirection: 'column', display: 'flex', gap: '4px' }}>
            <Typography
              sx={{
                fontSize: 12,
              }}
              color={NewColors().textSecondary}
            >
              Sold
            </Typography>
            <Typography
              sx={{
                fontSize: 14,
              }}
            >
              {step2Data?.saleChannel === 'DIRECT'
                ? 'Directly to a buyer'
                : 'Through a gallery or marketplace'}
            </Typography>
          </Box>
        </Box>

        <Box sx={{ flexDirection: 'column', display: 'flex', width: '50%', gap: '12px' }}>
          <Box sx={{ flexDirection: 'column', display: 'flex', gap: '4px' }}>
            <Typography
              sx={{
                fontSize: 12,
              }}
              color={NewColors().textSecondary}
            >
              Date of sale
            </Typography>
            <Typography
              sx={{
                fontSize: 14,
              }}
            >
              {step2Data?.saleDate ? format(new Date(step2Data?.saleDate), 'MMMM dd, yyyy') : 'N/A'}
            </Typography>
          </Box>

          <Box sx={{ flexDirection: 'column', display: 'flex', gap: '4px' }}>
            <Typography
              sx={{
                fontSize: 12,
              }}
              color={NewColors().textSecondary}
            >
              Payment
            </Typography>
            <Typography
              sx={{
                fontSize: 14,
              }}
            >
              {
                PaymentMethodOptions.find((method) => {
                  return method.value === step2Data?.paymentMethod;
                })?.label
              }
            </Typography>
          </Box>
        </Box>
      </Box>
      <Box sx={{ flexDirection: 'column', display: 'flex', mt: '24px' }}>
        <Box sx={{ alignItems: 'center', display: 'flex', gap: '6px', mb: '4px' }}>
          <LockSimpleIcon color={NewColors().textSecondary} size={14} />
          <Typography
            sx={{
              fontSize: 12,
            }}
            color={NewColors().textSecondary}
          >
            {step2Data?.saleChannel === 'DIRECT' ? 'Buyer' : 'Gallery or marketplace'}
          </Typography>
        </Box>
        {step2Data?.saleChannel === 'DIRECT' ? (
          <Box>
            <Typography
              sx={{
                fontSize: 14,
              }}
              component={'span'}
            >
              {step2Data?.aboutBuyer.buyerFullName},{' '}
            </Typography>
            <Typography
              sx={{
                fontSize: 14,
              }}
              component={'span'}
            >
              {step2Data?.aboutBuyer.buyerCountry}
            </Typography>
            {step2Data?.aboutBuyer.buyerEmail && (
              <Typography
                sx={{
                  fontSize: 14,
                }}
              >
                {step2Data?.aboutBuyer.buyerEmail}
              </Typography>
            )}
            {step2Data?.aboutBuyer?.buyerPhone && (
              <Typography
                sx={{
                  fontSize: 14,
                }}
              >
                {step2Data?.aboutBuyer?.buyerPhone}
              </Typography>
            )}
          </Box>
        ) : (
          <Box>
            <Typography
              sx={{
                fontSize: 14,
              }}
              component={'span'}
            >
              {step2Data?.aboutGallery?.galleryName},{' '}
            </Typography>
            <Typography
              sx={{
                fontSize: 14,
              }}
              component={'span'}
            >
              {step2Data?.aboutGallery?.galleryCountry}
            </Typography>
            {step2Data?.aboutGallery?.galleryEmail && (
              <Typography
                sx={{
                  fontSize: 14,
                }}
              >
                {step2Data?.aboutGallery?.galleryEmail}
              </Typography>
            )}
            {step2Data?.aboutGallery?.galleryBuyerName && (
              <Typography
                sx={{
                  fontSize: 14,
                }}
              >
                {step2Data?.aboutGallery?.galleryBuyerName}
              </Typography>
            )}
          </Box>
        )}
      </Box>
    </Box>
  );
};
