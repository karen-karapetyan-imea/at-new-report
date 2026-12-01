import { CaretLeftIcon } from '@phosphor-icons/react';
import { Typography, Box } from '@mui/material';
import DoneIcon from '@mui/icons-material/Done';
import { useNavigate } from 'react-router-dom';

import { useSingleVerificationContext } from '/src/Contexts/SingleVerificationContext';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { enterSx } from '/src/common/motion';

const Steps = ['Artwork', 'Sale Details', 'Documents', 'Review'];

export const Header = () => {
  const { activeStep } = useSingleVerificationContext();

  const { isMobile } = useArtyContext();

  const navigate = useNavigate();

  const handleGoToVerifications = () => {
    navigate('/verifications');
  };

  return (
    <>
      <Box
        sx={{
          justifyContent: 'space-between',
          padding: '12px 12px 0 12px',
          display: 'flex',
        }}
      >
        <Box
          sx={{
            '&:hover': { backgroundColor: NewColors().cardBackground },
            transition: 'background-color 0.3s ease',
            padding: '4px 12px 4px 8px',
            width: 'max-content',
            alignItems: 'center',
            borderRadius: '8px',
            cursor: 'pointer',
            display: 'flex',
            gap: '4px',
          }}
          onClick={handleGoToVerifications}
        >
          <CaretLeftIcon color={NewColors().textSecondary} size={18} />

          <Typography
            sx={{
              fontSize: 16,
            }}
            color={NewColors().textSecondary}
            component={'span'}
          >
            Verifications
          </Typography>
        </Box>
        {/*
        <Box
          sx={{
            '&:hover': { backgroundColor: NewColors().cardBackground },
            transition: 'background-color 0.3s ease',
            padding: '4px 12px 4px 8px',
            width: 'max-content',
            alignItems: 'center',
            borderRadius: '8px',
            cursor: 'pointer',
            display: 'flex',
            gap: '4px',
          }}
          onClick={handleGoToVerifications}
        >
          <FloppyDiskIcon color={NewColors().textSecondary} size={18} />
          <Typography color={NewColors().textSecondary} component={'span'} fontSize={16}>
            Save & exit
          </Typography>
        </Box> */}
      </Box>

      <Box
        sx={{
          padding: isMobile ? '4px 12px' : '6px 24px',
          mt: isMobile ? '6px' : '',
          justifyContent: 'center',
          alignItems: 'center',
          display: 'flex',
          width: '100%',
          gap: '8px',
        }}
      >
        {Steps.map((label, index) => {
          const isCurrentStep = activeStep === index + 1;
          const isPastStep = activeStep > index + 1;

          return (
            <Box sx={{ width: 'calc(100% - 24px / 4)', alignItems: 'center', display: 'flex' }} key={label}>
              <Box
                sx={{
                  border:
                    isCurrentStep || isPastStep
                      ? `1px solid${NewColors().primary}`
                      : `1px solid${NewColors().secondary}`,
                  backgroundColor: isPastStep && !isCurrentStep ? NewColors().primary : '',
                  transition: 'background-color 0.25s ease, border-color 0.25s ease',
                  mr: isMobile ? '' : '8px',
                  justifyContent: 'center',
                  alignItems: 'center',
                  borderRadius: '50%',
                  display: 'flex',
                  height: '20px',
                  color: 'white',
                  width: '20px',
                }}
              >
                {isPastStep ? (
                  <DoneIcon
                    sx={{
                      ...enterSx('scaleIn'),
                      color: isCurrentStep || isPastStep ? 'white' : NewColors().textSecondary,
                      fontSize: isMobile ? '14px' : '',
                      mt: '1px',
                    }}
                  />
                ) : (
                  <Typography
                    sx={{
                      fontSize: isMobile ? 10 : 12,
                      fontWeight: 400,
                      mt: '2px',
                    }}
                    color={isCurrentStep || isPastStep ? NewColors().primary : NewColors().textSecondary}
                  >
                    {index + 1}
                  </Typography>
                )}
              </Box>
              <Typography
                sx={{
                  display: isMobile ? 'none' : '',
                  fontWeight: 500,
                  width: '72px',
                  fontSize: 12,
                }}
                color={isCurrentStep || isPastStep ? NewColors().primary : NewColors().textSecondary}
              >
                {label}
              </Typography>
              <Box
                sx={{
                  backgroundColor: isCurrentStep || isPastStep ? NewColors().primary : NewColors().secondary,
                  width: isMobile ? 'calc(100% - 28px)' : 'calc(100% - 106px)',
                  transition: 'background-color 0.3s ease',
                  height: '4px',
                  ml: '8px',
                }}
              ></Box>
            </Box>
          );
        })}
      </Box>
    </>
  );
};
