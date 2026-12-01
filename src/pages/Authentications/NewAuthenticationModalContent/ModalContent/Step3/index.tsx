import { Typography, Box } from '@mui/material';
import DoneIcon from '@mui/icons-material/Done';

import { useModalContentContext } from '../ModalContentContext';

import { staggerChildrenSx, enterSx } from '/src/common/motion';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { ScrollBarStylesGenerator } from '/src/utils';
import { NewColors } from '/src/globalStyles/colors';

const ArtworkTypeOptions = [
  {
    options: [
      'Remote service',
      'No shipping required',
      'Fast signal (24–48h)',
      'AI color & signature analysis',
      'Basic expert review',
      'PDF report delivered',
    ],
    description: 'Verify a sale for an artwork already in your ArtyTraders portfolio',
    color: NewColors().alternativeColor,
    title: 'AI Pre-Screen',
    value: 'AI_PRE_SCREEN',
    label: 'Fixed Price',
    price: '$590',
  },
  {
    options: [
      'Human expert analysis',
      'May require laboratory testing',
      'Pricing determined after review',
      'Shipping may be required',
      'Comprehensive report',
    ],
    description: 'Verify a sale for an artwork not yet in the ArtyTraders database',
    color: NewColors().primary,
    price: 'Custom pricing',
    value: 'EXPERT_REVIEW',
    title: 'Expert Review',
    label: 'Custom',
  },
  {
    options: [
      'Complete lab tests (Raman, XRF, UV)',
      'Shipping required',
      'Institutional-level verification',
      'Pricing after artwork review',
      'Certificate available',
    ],
    description: 'Verify a sale for an artwork not yet in the ArtyTraders database',
    title: 'Full Scientific Authentication',
    value: 'FULL_SCIENTIFIC',
    price: 'Custom pricing',
    label: 'Premium',
    color: '#00d3f3',
  },
];

export const Step3 = () => {
  const { setStep3Data, step3Data } = useModalContentContext();
  const { isMobile } = useArtyContext();

  const handleChangeArtworkType = (value: string) => {
    setStep3Data({ ...step3Data, service: value });
  };

  return (
    <Box sx={{ flexDirection: 'column', padding: '12px', display: 'flex' }}>
      <Typography
        sx={{
          fontSize: isMobile ? 14 : 16,
          fontWeight: 600,
        }}
      >
        Choose Authentication Type
      </Typography>

      <Box
        sx={{
          flexDirection: isMobile ? 'column' : 'row',
          display: 'flex',
          gap: '12px',
          mt: '12px',
          ...staggerChildrenSx('scaleIn'),
          ...ScrollBarStylesGenerator('390px', '', '8px'),
        }}
      >
        {ArtworkTypeOptions.map((option) => {
          const isChosen = step3Data.service === option.value;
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
                width: isMobile ? '100%' : '50%',
                borderRadius: '16px',
                position: 'relative',
                alignItems: 'center',
                padding: '12px',
                display: 'flex',
                gap: '16px',
              }}
              onClick={() => {
                handleChangeArtworkType(option.value);
              }}
              key={option.value}
            >
              <Box
                sx={{
                  flexDirection: 'column',
                  display: 'flex',
                  width: '100%',
                  gap: '4px',
                }}
              >
                <Box
                  sx={{
                    backgroundColor: option.color,
                    borderRadius: '10px',
                    width: 'max-content',
                    padding: '1px 8px',
                  }}
                >
                  <Typography
                    sx={{
                      userSelect: 'none',
                      fontWeight: 500,
                      fontSize: 10,
                    }}
                    color="white"
                  >
                    {option.label}
                  </Typography>
                </Box>
                <Typography
                  sx={{
                    fontSize: isMobile ? 12 : 14,
                    userSelect: 'none',
                    fontWeight: 600,
                    mt: '6px',
                  }}
                >
                  {option.title}
                </Typography>
                <Typography
                  sx={{
                    display: isMobile ? 'none' : '',
                    fontSize: isMobile ? 10 : 14,
                    userSelect: 'none',
                    fontWeight: 500,
                  }}
                  color={option.color}
                >
                  {option.price}
                </Typography>
                <Box sx={{ flexDirection: 'column', display: 'flex', gap: '4px', mt: '8px' }}>
                  {option.options.map((item) => {
                    return (
                      <Box sx={{ alignItems: 'center', display: 'flex', gap: '6px' }} key={item}>
                        <DoneIcon sx={{ color: NewColors().alternativeColor, fontSize: '12px' }} />
                        <Typography
                          sx={{
                            userSelect: 'none',
                            fontSize: 10,
                          }}
                        >
                          {item}
                        </Typography>
                      </Box>
                    );
                  })}
                </Box>
              </Box>
              {isChosen && (
                <Box
                  sx={{
                    ...enterSx('pop'),
                    backgroundColor: NewColors().primary,
                    height: isMobile ? '18px' : '20px',
                    width: isMobile ? '18px' : '20px',
                    right: isMobile ? '6px' : '10px',
                    top: isMobile ? '6px' : '10px',
                    justifyContent: 'center',
                    position: 'absolute',
                    alignItems: 'center',
                    borderRadius: '50%',
                    display: 'flex',
                  }}
                >
                  <DoneIcon sx={{ fontSize: isMobile ? '14px' : '14px', color: 'white' }} />
                </Box>
              )}
            </Box>
          );
        })}
      </Box>
    </Box>
  );
};
