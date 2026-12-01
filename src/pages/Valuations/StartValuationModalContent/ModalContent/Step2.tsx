import { Typography, Box } from '@mui/material';
import DoneIcon from '@mui/icons-material/Done';

import { useModalContentContext } from './ModalContentContext';

import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';

const ArtworkTypeOptions = [
  {
    description: 'Verify a sale for an artwork already in your ArtyTraders portfolio',
    label: 'Existing Artwork',
    value: 'Existing',
  },
  {
    description: 'Verify a sale for an artwork not yet in the ArtyTraders database',
    label: 'New Artwork',
    value: 'New',
  },
];

export const Step2 = () => {
  const { setIsBasicValuationArtwork, setArtworkType, setStep3Data, artworkType } = useModalContentContext();
  const { isMobile } = useArtyContext();

  const handleChangeArtworkType = (value: string) => {
    setArtworkType(value);
    setStep3Data({ existingArtwork: null, newArtwork: null });
    setIsBasicValuationArtwork(false);
  };

  return (
    <Box sx={{ flexDirection: 'column', padding: '12px', display: 'flex' }}>
      <Typography
        sx={{
          fontSize: isMobile ? 14 : 16,
          fontWeight: 600,
        }}
      >
        Choose Your Artwork
      </Typography>

      <Box sx={{ display: 'flex', gap: '12px', mt: '12px' }}>
        {ArtworkTypeOptions.map((option) => {
          const isChosen = artworkType === option.value;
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
                height: isMobile ? '64px' : '110px',
                borderRadius: '16px',
                position: 'relative',
                alignItems: 'center',
                padding: '12px',
                display: 'flex',
                width: '50%',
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
