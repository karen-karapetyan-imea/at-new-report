import { Typography, Button, Box } from '@mui/material';
import DoneIcon from '@mui/icons-material/Done';
import { useNavigate } from 'react-router-dom';

import { useModalContentContext } from '../ModalContentContext';

import { useOrganizationContext } from '/src/Contexts/OrganizationContext';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';

const ValuationTypeOptions = [
  {
    description: 'Foundational identification, narrative, and primary valuation baseline.',
    label: 'Foundational Valuation',
    value: 'BASIC',
  },
  {
    description:
      'Includes all Foundational sections plus advanced intelligence layer with deep market, comparative, and predictive analysis.',
    label: 'Advanced Valuation',
    value: 'PRO',
  },
];

export const Step4 = () => {
  const { isBasicValuationArtwork, setValuationType, valuationType } = useModalContentContext();
  const { userInfo } = useOrganizationContext();
  const { isMobile } = useArtyContext();

  const navigate = useNavigate();

  const handleChangeValuation = (value: string) => {
    setValuationType(value);
  };

  const handleGoToPayment = () => {
    navigate('/payment');
  };

  const canNotValuate =
    (valuationType === 'BASIC' && userInfo.credits < 85) ||
    (valuationType === 'PRO' && userInfo.credits < 285);

  return (
    <Box sx={{ flexDirection: 'column', padding: '12px', display: 'flex' }}>
      <Typography
        sx={{
          fontSize: isMobile ? 14 : 16,
          fontWeight: 600,
        }}
      >
        Choose Your Valuation Type
      </Typography>

      <Box sx={{ display: 'flex', gap: '12px', mt: '12px' }}>
        {ValuationTypeOptions.map((option) => {
          const isChosen = valuationType === option.value;
          const isDisabled = isBasicValuationArtwork && option.value === 'BASIC';
          return (
            <Box
              sx={{
                '&:hover': {
                  boxShadow: isDisabled ? '' : `0px 0px 10px 0px ${NewColors().primary + 50}`,
                  border: isDisabled ? '' : `1px solid ${NewColors().primary}`,
                },
                backgroundColor: isChosen ? NewColors().mineBackground : NewColors().cardBackground,
                border: isChosen ? `1px solid ${NewColors().primary}` : `1px solid #6b728038`,
                cursor: isChosen || isDisabled ? 'default' : 'pointer',
                transition: 'box-shadow 0.3s,border 0.3s',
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
                if (isDisabled) {
                  return;
                }
                handleChangeValuation(option.value);
              }}
              key={option.value}
            >
              {isDisabled && (
                <Box
                  sx={{
                    backgroundColor: NewColors().blockBackground + 80,
                    position: 'absolute',
                    borderRadius: '16px',
                    height: '100%',
                    width: '100%',
                    zIndex: '10',
                    left: '0',
                  }}
                />
              )}
              {isDisabled && (
                <Box
                  sx={{
                    backgroundColor: NewColors().alternativeColor,
                    position: 'absolute',
                    padding: '4px 12px',
                    borderRadius: '6px',
                    right: '8px',
                    top: '8px',
                    zIndex: 1,
                  }}
                >
                  <Typography
                    sx={{
                      color: '#FFFFFF',
                      fontWeight: 700,
                      fontSize: 10,
                    }}
                  >
                    Unlocked
                  </Typography>
                </Box>
              )}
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
                    fontSize: isMobile ? 10 : 12,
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

      {canNotValuate && (
        <Box
          sx={{
            justifyContent: 'center',
            alignItems: 'center',
            display: 'flex',
            gap: '8px',
            mt: '12px',
          }}
        >
          <Typography
            sx={{
              fontSize: 12,
            }}
            color={NewColors().primary}
          >
            You don't have sufficient credits
          </Typography>
          <Button onClick={handleGoToPayment} sx={{ height: '22px' }} variant="contained" size="small">
            Buy Credits
          </Button>
        </Box>
      )}
    </Box>
  );
};
