import { Typography, Checkbox, Box } from '@mui/material';
import { InfoIcon } from '@phosphor-icons/react';

import { useSingleVerificationContext } from '/src/Contexts/SingleVerificationContext';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';

export const WhatHappensNextSection = () => {
  const { setStep4Errors, setCanConfirm, step4Errors, canConfirm } = useSingleVerificationContext();
  const { isMobile } = useArtyContext();

  const validateField = (field: string, value: any) => {
    if (!value) {
      setStep4Errors((prev: any) => ({ ...prev, [field]: 'Required' }));
    } else {
      setStep4Errors((prev: any) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const handleChange = () => {
    setCanConfirm(!canConfirm);
    validateField('canConfirm', !canConfirm);
  };

  const steps = [
    {
      description: (
        <>
          Typical review time{' '}
          <Box
            sx={{
              border: `1px dashed ${NewColors().primary}`,
              color: NewColors().textSecondary,
              justifyContent: 'center',
              display: 'inline-flex',
              alignItems: 'center',
              borderRadius: '6px',
              fontSize: '12px',
              fontWeight: 500,
              height: '18px',
              ml: '4px',
              px: '6px',
            }}
            component="span"
          >
            TBC
          </Box>
        </>
      ),
      title: 'Our team reviews your sale',
      number: 1,
    },
    {
      description: 'If something is missing, this sale shows “Action needed” with what to send.',
      title: 'We may ask you a question',
      number: 2,
    },
    {
      description: 'Only after approval. You’ll find it in Your verifications.',
      title: 'Your certificate is issued',
      number: 3,
    },
  ];

  return (
    <Box sx={{ borderTop: `1px solid ${NewColors().borderColor}`, mt: '16px', pt: '16px' }}>
      <Typography
        sx={{
          fontWeight: 500,
          mb: '12px',
        }}
      >
        What happens next
      </Typography>
      <Box
        sx={{
          flexDirection: 'column',
          display: 'flex',
          width: '100%',
        }}
      >
        {steps.map((step, index) => (
          <Box
            sx={{
              minHeight: index === steps.length - 1 ? '64px' : '78px',
              position: 'relative',
              display: 'flex',
            }}
            key={step.number}
          >
            <Box
              sx={{
                justifyContent: 'center',
                position: 'relative',
                display: 'flex',
                width: '40px',
                flexShrink: 0,
              }}
            >
              {index !== steps.length - 1 && (
                <Box
                  sx={{
                    bgcolor: NewColors().borderColor,
                    transform: 'translateX(-50%)',
                    position: 'absolute',
                    width: '1px',
                    top: '28px',
                    left: '50%',
                    bottom: 0,
                  }}
                />
              )}

              <Box
                sx={{
                  border: `1px solid ${NewColors().borderColor}`,
                  color: NewColors().textSecondary,
                  justifyContent: 'center',
                  position: 'relative',
                  alignItems: 'center',
                  borderRadius: '50%',
                  fontSize: '16px',
                  display: 'flex',
                  fontWeight: 500,
                  height: '28px',
                  width: '28px',
                  zIndex: 1,
                }}
              >
                {step.number}
              </Box>
            </Box>

            <Box
              sx={{
                minWidth: 0,
                pl: '12px',
                pt: '1px',
                flex: 1,
              }}
            >
              <Typography
                sx={{
                  fontSize: '16px',
                  fontWeight: 500,
                }}
              >
                {step.title}
              </Typography>

              <Typography
                sx={{
                  color: NewColors().textSecondary,
                  fontSize: '14px',
                  fontWeight: 400,
                  mt: '2px',
                }}
                component="div"
              >
                {step.description}
              </Typography>
            </Box>
          </Box>
        ))}
      </Box>

      <Box
        sx={{
          alignItems: isMobile ? 'flex-start' : 'center',
          mt: isMobile ? '12px' : '',
          cursor: 'pointer',
          display: 'flex',
          gap: '6px',
          mb: '12px',
        }}
        onClick={handleChange}
      >
        <Checkbox checked={canConfirm} />
        <Typography
          sx={{
            userSelect: 'none',
            fontWeight: 400,
            fontSize: 14,
          }}
        >
          I confirm this sale information is accurate and that I’m authorized to provide these documents for
          review.
        </Typography>
      </Box>

      {step4Errors?.canConfirm && (
        <Box
          sx={{
            alignItems: 'center',
            width: 'max-content',
            display: 'flex',
            mt: '-8px',
            gap: '6px',
            mb: '12px',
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
            Confirm that the information is accurate before you send it.
          </Typography>
        </Box>
      )}
    </Box>
  );
};
