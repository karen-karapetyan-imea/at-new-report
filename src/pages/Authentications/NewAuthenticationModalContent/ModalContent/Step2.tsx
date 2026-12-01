import { Typography, Box } from '@mui/material';
import DoneIcon from '@mui/icons-material/Done';

import { useModalContentContext } from './ModalContentContext';

import { staggerChildrenSx, enterSx } from '/src/common/motion';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { ScrollBarStylesGenerator } from '/src/utils';
import { NewColors } from '/src/globalStyles/colors';

const PurposeTypeOptions = [
  {
    description: 'I plan to sell this artwork soon',
    label: 'Sale preparation',
    value: 'SALE_PREPARATION',
  },
  {
    description: 'I need documentation for insurance coverage',
    label: 'Insurance',
    value: 'INSURANCE',
  },
  {
    description: 'Personal collection documentation',
    value: 'COLLECTION_RECORDS',
    label: 'Collection records',
  },
  {
    description: 'Verification before purchasing',
    value: 'DUE_DILIGENCE',
    label: 'Due diligence',
  },
  {
    description: "I want to know if it's authentic",
    value: 'PERSONAL_KNOWLEDGE',
    label: 'Personal knowledge',
  },
];

export const Step2 = () => {
  const { setStep2Data, step2Data } = useModalContentContext();
  const { isMobile } = useArtyContext();

  const handleChangeArtworkType = (value: string) => {
    setStep2Data({ ...step2Data, purpose: value });
  };

  return (
    <Box sx={{ flexDirection: 'column', padding: '12px', display: 'flex' }}>
      <Typography
        sx={{
          fontSize: isMobile ? 14 : 16,
          fontWeight: 600,
        }}
      >
        Choose Your Authentication Type
      </Typography>

      <Box
        sx={{
          flexDirection: 'column',
          display: 'flex',
          gap: '8px',
          mt: '12px',
          ...staggerChildrenSx('scaleIn'),
          ...ScrollBarStylesGenerator('390px', '', '8px'),
        }}
      >
        {PurposeTypeOptions.map((option) => {
          const isChosen = step2Data?.purpose === option.value;
          return (
            <Box
              sx={{
                '&:hover': {
                  boxShadow: `0px 0px 10px 0px ${NewColors().primary + 50}`,
                  border: `1px solid ${NewColors().primary}`,
                },
                backgroundColor: isChosen ? NewColors().mineBackground : NewColors().cardBackground,
                border: isChosen ? `1px solid ${NewColors().primary}` : `1px solid #6b728038`,
                transition: 'box-shadow 0.3s,border 0.3s',
                cursor: isChosen ? 'default' : 'pointer',
                boxShadow: '0px 0px 10px 0px #6b728038',
                borderRadius: '16px',
                position: 'relative',
                alignItems: 'center',
                padding: '12px',
                display: 'flex',
                width: '100%',
                gap: '16px',
              }}
              onClick={() => {
                handleChangeArtworkType(option.value);
              }}
              key={option.value}
            >
              <Box
                sx={{
                  width: isMobile ? '100%' : 'calc(100% - 50px)',
                  flexDirection: 'column',
                  display: 'flex',
                }}
              >
                <Typography
                  sx={{
                    fontSize: isMobile ? 12 : 16,
                    userSelect: 'none',
                    fontWeight: 600,
                  }}
                >
                  {option.label}
                </Typography>
                <Typography
                  sx={{
                    display: isMobile ? 'none' : '',
                    fontSize: isMobile ? 10 : 14,
                    userSelect: 'none',
                    fontWeight: 400,
                  }}
                  color={NewColors().textSecondary}
                >
                  {option.description}
                </Typography>
              </Box>
              {isChosen && (
                <Box
                  sx={{
                    ...enterSx('pop'),
                    backgroundColor: NewColors().primary,
                    height: isMobile ? '18px' : '24px',
                    width: isMobile ? '18px' : '24px',
                    right: isMobile ? '6px' : '12px',
                    top: isMobile ? '6px' : '12px',
                    justifyContent: 'center',
                    position: 'absolute',
                    alignItems: 'center',
                    borderRadius: '50%',
                    display: 'flex',
                  }}
                >
                  <DoneIcon sx={{ fontSize: isMobile ? '14px' : '16px', color: 'white' }} />
                </Box>
              )}
            </Box>
          );
        })}
      </Box>
    </Box>
  );
};
