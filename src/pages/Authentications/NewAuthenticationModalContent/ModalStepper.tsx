import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import { Typography, Box } from '@mui/material';
import DoneIcon from '@mui/icons-material/Done';

import { Steps } from './constants';

import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { enterSx } from '/src/common/motion';

type Props = { step: number };

export const ModalStepper = ({ step }: Props) => {
  const { isMobile } = useArtyContext();

  return (
    <Box
      sx={{
        borderBottom: `1px solid ${NewColors().borderColor}`,
        borderTop: `1px solid ${NewColors().borderColor}`,
        backgroundColor: NewColors().blockBackground,
        justifyContent: 'center',
        alignItems: 'center',
        display: 'flex',
        padding: '6px',
        width: '100%',
        gap: '8px',
      }}
    >
      {Steps.map((label, index) => {
        const isCurrentStep = step === index + 1;
        const isPastStep = step > index + 1;

        return (
          <Box sx={{ alignItems: 'center', display: 'flex', gap: '8px' }} key={label}>
            <Box
              sx={{
                boxShadow: isCurrentStep
                  ? `0 0 0 4px color-mix(in srgb, ${NewColors().alternativeColor} 28%, transparent)`
                  : '0 0 0 0 transparent',
                backgroundColor:
                  isCurrentStep || isPastStep ? NewColors().alternativeColor : NewColors().secondary,
                transition: 'background-color 0.25s ease, box-shadow 0.3s ease, transform 0.3s ease',
                transform: isCurrentStep ? 'scale(1.12)' : 'scale(1)',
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
                <DoneIcon sx={{ ...enterSx('pop'), fontSize: isMobile ? '14px' : '' }} />
              ) : (
                <Typography
                  sx={{
                    fontSize: isMobile ? 10 : 12,
                    fontWeight: 600,
                  }}
                  color="white"
                >
                  {index + 1}
                </Typography>
              )}
            </Box>
            <Typography
              sx={{
                display: isMobile ? 'none' : '',
                fontWeight: 500,
                fontSize: 12,
              }}
              color={isCurrentStep || isPastStep ? NewColors().alternativeColor : NewColors().textSecondary}
            >
              {label}
            </Typography>
            {index + 1 !== Steps.length && (
              <ArrowForwardIosIcon
                sx={{ fontSize: isMobile ? '12px' : '16px', color: NewColors().textSecondary }}
              />
            )}
          </Box>
        );
      })}
    </Box>
  );
};
