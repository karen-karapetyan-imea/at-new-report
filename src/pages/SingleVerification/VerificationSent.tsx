import { PaperPlaneTiltIcon, ArrowRightIcon, CheckIcon } from '@phosphor-icons/react';
import { Typography, Button, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { format } from 'date-fns';

import { useSingleVerificationContext } from '/src/Contexts/SingleVerificationContext';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { VerificationSentImage } from '/src/assets';
import { enterSx } from '/src/common/motion';

export const VerificationSent = () => {
  const { submitVerificationData } = useSingleVerificationContext();
  const { isMobile } = useArtyContext();

  const navigate = useNavigate();

  const handleGoToVerifications = () => {
    navigate('/verifications');
  };

  const handleGoToThisVerification = () => {
    navigate(`/verifications/transaction/${submitVerificationData.id}`);
  };

  const steps = [
    {
      description: format(new Date(submitVerificationData?.submittedAt), 'd MMM yyyy'),
      title: 'Sent',
      number: 1,
    },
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
      number: 2,
    },
    {
      description: 'Only after approval, with the sharing choices you made.',
      title: 'Your certificate is issued',
      number: 3,
    },
  ];

  return (
    <Box
      sx={{
        ...enterSx('fadeIn'),
        ...enterSx('fadeIn'),
        justifyContent: 'center',
        alignItems: 'center',
        display: 'flex',
        height: '100%',
        width: '100%',
      }}
    >
      <Box
        sx={{
          width: isMobile ? '100%' : '50%',
          padding: isMobile ? '12px' : '0',
          flexDirection: 'column',
          display: 'flex',
        }}
      >
        <VerificationSentImage />
        <Box sx={{ alignItems: 'center', display: 'flex', gap: '6px' }}>
          <PaperPlaneTiltIcon color={NewColors().primary} size={16} />
          <Typography
            sx={{
              fontWeight: 500,
              fontSize: 14,
            }}
            color={NewColors().primary}
          >
            SENT FOR REVIEW
          </Typography>
        </Box>
        <Typography
          sx={{
            fontFamily: 'Libre Caslon Display',
            mt: isMobile ? '4px' : '12px',
            fontSize: isMobile ? 32 : 48,
            mb: isMobile ? '4px' : '8px',
          }}
        >
          Your sale is with our team.
        </Typography>
        <Typography
          sx={{
            fontSize: 16,
          }}
          color={NewColors().textSecondary}
        >
          We’ll check the evidence for asd. If we need anything, this sale will show “Action needed” with
          exactly what to send
        </Typography>
        <Box
          sx={{
            backgroundColor: NewColors().cardBackground + 50,
            border: `1px solid #6b728038`,
            borderRadius: '10px',
            width: 'max-content',
            padding: '6px 12px',
            mt: '12px',
          }}
        >
          <Typography
            sx={{
              fontSize: 14,
            }}
            color={NewColors().textSecondary}
            component={'span'}
          >
            Verification ID {'-'}
            <Typography
              sx={{
                fontWeight: 500,
                fontSize: 14,
              }}
              component={'span'}
            >
              {' '}
              {submitVerificationData?.publicId}
            </Typography>
          </Typography>
        </Box>

        <Box
          sx={{
            backgroundColor: NewColors().cardBackground + 50,
            border: `1px solid #6b728038`,
            flexDirection: 'column',
            borderRadius: '10px',
            padding: '12px',
            display: 'flex',
            width: '100%',
            mt: '16px',
          }}
        >
          {steps.map((step, index) => (
            <Box
              sx={{
                minHeight: index === steps.length - 1 ? '48px' : '64px',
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
                  {step.number === 1 ? (
                    <CheckIcon color={NewColors().textSecondary} weight="bold" size={18} />
                  ) : (
                    step.number
                  )}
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

        <Box sx={{ flexDirection: isMobile ? 'column' : 'row', display: 'flex', gap: '12px', mt: '16px' }}>
          <Button
            endIcon={<ArrowRightIcon weight="bold" size={16} />}
            onClick={handleGoToThisVerification}
            variant="contained"
            size="small"
          >
            View this verification
          </Button>
          <Button onClick={handleGoToVerifications} variant="contained" color="secondary" size="small">
            Back to Verifications
          </Button>
        </Box>
      </Box>
    </Box>
  );
};
