import { LockSimpleIcon, InfoIcon } from '@phosphor-icons/react';
import { Typography, TextField, Box } from '@mui/material';

import { useSingleVerificationContext } from '/src/Contexts/SingleVerificationContext';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';

export const AboutTheBuyer = () => {
  const { isMobile } = useArtyContext();
  const { setStep2Errors, setStep2Data, step2Errors, step2Data } = useSingleVerificationContext();

  const validateField = (field: string, value: any) => {
    if (!value) {
      setStep2Errors((prev: any) => ({ ...prev, [field]: 'Required' }));
    } else {
      setStep2Errors((prev: any) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const handleChangeBuyerName = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setStep2Data({
      ...step2Data,
      aboutBuyer: { ...step2Data?.aboutBuyer, buyerFullName: event.target.value },
    });
    validateField('buyerFullName', event.target.value);
  };

  const handleChangeBuyerCountry = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setStep2Data({
      ...step2Data,
      aboutBuyer: { ...step2Data?.aboutBuyer, buyerCountry: event.target.value },
    });
    validateField('buyerCountry', event.target.value);
  };

  const handleChangeBuyerEmail = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setStep2Data({
      ...step2Data,
      aboutBuyer: { ...step2Data?.aboutBuyer, buyerEmail: event.target.value },
    });
    validateField('buyerEmailOrBuyerPhone', event.target.value);
  };

  const handleChangeBuyerPhone = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setStep2Data({
      ...step2Data,
      aboutBuyer: { ...step2Data?.aboutBuyer, buyerPhone: event.target.value },
    });
    validateField('buyerEmailOrBuyerPhone', event.target.value);
  };

  return (
    <Box sx={{ mt: '24px' }}>
      <Box sx={{ justifyContent: 'space-between', alignItems: 'center', display: 'flex' }}>
        <Typography component={'span'}>About the buyer</Typography>
        <Box sx={{ alignItems: 'center', display: 'flex', gap: '4px', mr: '2px' }}>
          <LockSimpleIcon color={NewColors().textSecondary} size={14} />
          <Typography
            sx={{
              fontSize: 12,
            }}
            color={NewColors().textSecondary}
            component={'span'}
          >
            Private
          </Typography>
        </Box>
      </Box>
      <Typography
        sx={{
          fontSize: 14,
        }}
        color={NewColors().textSecondary}
      >
        Our team uses this to cross-check the sale. It never appears on your certificate.
      </Typography>

      <Box
        sx={{
          flexDirection: isMobile ? 'column' : 'row',
          gap: isMobile ? '' : '16px',
          display: 'flex',
          width: '100%',
          mt: '12px',
          mb: '8px',
        }}
      >
        <Box sx={{ width: isMobile ? '100%' : '50%' }}>
          <Typography
            sx={{
              fontSize: isMobile ? 10 : 14,
              pb: isMobile ? '2px' : '4px',
              fontWeight: 600,
            }}
            color={NewColors().textSecondary}
          >
            Buyer’s full name *
          </Typography>
          <TextField
            helperText={
              step2Errors?.buyerFullName && (
                <Box
                  sx={{
                    alignItems: 'center',
                    width: 'max-content',
                    display: 'flex',
                    gap: '6px',
                    mb: '0px',
                  }}
                >
                  <InfoIcon color={NewColors().invalid} size={14} />
                  <Typography
                    sx={{
                      fontSize: 12,
                    }}
                    color={NewColors().invalid}
                    component={'span'}
                  >
                    Enter the buyer’s name.
                  </Typography>
                </Box>
              )
            }
            sx={{
              mb: isMobile ? '8px' : '12px',
              width: '100%',
            }}
            slotProps={{
              formHelperText: { component: 'div' },
            }}
            value={step2Data?.aboutBuyer?.buyerFullName || ''}
            onChange={handleChangeBuyerName}
            autoComplete="off"
            size="medium"
          />
        </Box>

        <Box sx={{ width: isMobile ? '100%' : '50%' }}>
          <Typography
            sx={{
              fontSize: isMobile ? 10 : 14,
              pb: isMobile ? '2px' : '4px',
              fontWeight: 600,
            }}
            color={NewColors().textSecondary}
          >
            Country *
          </Typography>

          <TextField
            helperText={
              step2Errors?.buyerCountry && (
                <Box
                  sx={{
                    width: isMobile ? '100%' : 'max-content',
                    alignItems: 'center',
                    display: 'flex',
                    gap: '6px',
                    mb: '0px',
                  }}
                >
                  <InfoIcon color={NewColors().invalid} size={14} />
                  <Typography
                    sx={{
                      fontSize: 12,
                    }}
                    color={NewColors().invalid}
                    component={'span'}
                  >
                    Enter the buyer’s country.
                  </Typography>
                </Box>
              )
            }
            sx={{
              mb: isMobile ? '8px' : '12px',
              width: '100%',
            }}
            slotProps={{
              formHelperText: { component: 'div' },
            }}
            value={step2Data?.aboutBuyer?.buyerCountry || ''}
            onChange={handleChangeBuyerCountry}
            placeholder="e.g. Germany"
            autoComplete="off"
            size="medium"
          />
        </Box>
      </Box>

      <Typography
        sx={{
          fontSize: 16,
        }}
      >
        How can we reach the buyer?
      </Typography>

      <Box
        sx={{
          flexDirection: isMobile ? 'column' : 'row',
          gap: isMobile ? '' : '16px',
          display: 'flex',
          width: '100%',
          mt: '4px',
        }}
      >
        <Box sx={{ width: isMobile ? '100%' : '50%' }}>
          <Typography
            sx={{
              fontSize: isMobile ? 10 : 14,
              pb: isMobile ? '2px' : '4px',
              fontWeight: 600,
            }}
            color={NewColors().textSecondary}
          >
            Email
          </Typography>
          <TextField
            sx={{
              width: '100%',
            }}
            value={step2Data?.aboutBuyer?.buyerEmail || ''}
            onChange={handleChangeBuyerEmail}
            placeholder="name@example.com"
            autoComplete="off"
            size="medium"
            type="email"
          />
        </Box>

        <Box sx={{ width: isMobile ? '100%' : '50%', mt: isMobile ? '6px' : '' }}>
          <Typography
            sx={{
              fontSize: isMobile ? 10 : 14,
              pb: isMobile ? '2px' : '4px',
              fontWeight: 600,
            }}
            color={NewColors().textSecondary}
          >
            Phone
          </Typography>

          <TextField
            sx={{
              width: '100%',
            }}
            value={step2Data?.aboutBuyer?.buyerPhone || ''}
            placeholder="e.g. +49 151 234 5678"
            onChange={handleChangeBuyerPhone}
            autoComplete="off"
            type="number"
            size="medium"
          />
        </Box>
      </Box>
      {step2Errors?.buyerEmailOrBuyerPhone && (
        <Box
          sx={{
            alignItems: 'center',
            width: 'max-content',
            display: 'flex',
            gap: '6px',
            mt: '4px',
          }}
        >
          <InfoIcon color={NewColors().invalid} size={14} />
          <Typography
            sx={{
              fontSize: 12,
            }}
            color={NewColors().invalid}
            component={'span'}
          >
            Add the buyer’s email address or phone number, whichever you have.
          </Typography>
        </Box>
      )}
      <Typography
        sx={{
          fontSize: 10,
          mb: '12px',
          mt: '6px',
        }}
        color={NewColors().textSecondary}
      >
        Add an email address or a phone number, whichever you have. Our team only uses it if it needs to
        confirm the sale.
      </Typography>
    </Box>
  );
};
