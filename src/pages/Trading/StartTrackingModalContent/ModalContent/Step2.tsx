import { Typography, Box } from '@mui/material';
import DoneIcon from '@mui/icons-material/Done';

import { useModalContentContext } from './ModalContentContext';
import { TrackingTypeOptions } from '../constants';

import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';

type OptionsType = {
  icon: React.ReactNode;
  description: string;
  label: string;
  value: string;
};

export const Step2 = () => {
  const { setSelectedCollectionId, setSelectedArtworkId, setTrackingType, trackingType } =
    useModalContentContext();
  const { isMobile } = useArtyContext();

  const handleChangeTrackingType = (value: string) => {
    setTrackingType(value);
    setSelectedCollectionId('');
    setSelectedArtworkId('');
  };

  return (
    <Box
      sx={{
        flexDirection: 'column',
        padding: '12px',
        display: 'flex',
      }}
    >
      <Typography
        sx={{
          fontWeight: 600,
          fontSize: 16,
        }}
      >
        What Would You Like To Track?
      </Typography>

      <Box sx={{ gap: isMobile ? '8px' : '16px', mt: isMobile ? '8px' : '16px', display: 'flex' }}>
        {TrackingTypeOptions.map((option: OptionsType) => {
          const isChosen = trackingType === option.value;
          return (
            <Box
              sx={{
                '&:hover': {
                  boxShadow: `0px 0px 10px 0px ${NewColors().primary + 50}`,
                  border: `1px solid ${NewColors().primary}`,
                },
                backgroundColor: isChosen ? NewColors().mineBackground : NewColors().blockBackground,
                border: isChosen ? `1px solid ${NewColors().primary}` : `1px solid #6b728038`,
                transition: 'box-shadow 0.3s,border 0.3s',
                cursor: isChosen ? 'default' : 'pointer',
                boxShadow: '0px 0px 10px 0px #6b728038',
                flexDirection: 'column',
                borderRadius: '16px',
                position: 'relative',
                padding: '12px',
                display: 'flex',
                height: '82px',
                width: '50%',
              }}
              onClick={() => {
                handleChangeTrackingType(option.value);
              }}
              key={option.value}
            >
              <Typography
                sx={{
                  fontSize: isMobile ? 14 : 16,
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
              {isChosen && (
                <Box
                  sx={{
                    backgroundColor: NewColors().primary,
                    right: isMobile ? '6px' : '12px',
                    top: isMobile ? '6px' : '12px',
                    justifyContent: 'center',
                    position: 'absolute',
                    alignItems: 'center',
                    borderRadius: '50%',
                    display: 'flex',
                    height: '24px',
                    width: '24px',
                  }}
                >
                  <DoneIcon sx={{ fontSize: '16px', color: 'white' }} />
                </Box>
              )}
            </Box>
          );
        })}
      </Box>
    </Box>
  );
};
