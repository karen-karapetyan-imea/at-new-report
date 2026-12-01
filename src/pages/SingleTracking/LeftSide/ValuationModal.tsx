import { CurrencyDollarIcon, CheckCircleIcon, ArrowRightIcon } from '@phosphor-icons/react';
import { CircularProgress, Typography, Button, Box } from '@mui/material';
import { toast } from 'react-toastify';
import { useState } from 'react';

import { foundationalFeatures, advancedFeatures } from '../constants';
import { ArtworkType } from '../../Artworks/constants';

import { useOrganizationContext } from '/src/Contexts/OrganizationContext';
import { startValuation } from '/src/services/artworksService';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { ScrollBarStylesGenerator } from '/src/utils';
import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';

type Props = {
  setReloadPage: React.Dispatch<React.SetStateAction<boolean>>;
  artwork: ArtworkType;
};

export const ValuationModal = ({ setReloadPage, artwork }: Props) => {
  const [isLoading, setIsLoading] = useState(false);

  const { isMobile } = useArtyContext();
  const { userInfo } = useOrganizationContext();

  const handleValuate280 = async () => {
    if (isLoading) {
      return;
    }
    setIsLoading(true);
    try {
      await startValuation({ id: artwork.id, isBasic: false });
      toast.success('Success');
      setReloadPage(true);
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.detail || 'Fail');
    }
  };

  return (
    <Box sx={{ flexDirection: 'column', display: 'flex', width: '100%' }}>
      <Box
        sx={{
          borderBottom: `1px solid ${NewColors().dividerColor}`,
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '12px',
          display: 'flex',
        }}
      >
        <Typography
          sx={{
            width: isMobile ? '90%' : '100%',
            fontSize: isMobile ? 14 : 18,
            fontWeight: 600,
          }}
        >
          Valuate the artwork to enable tracking.
        </Typography>
      </Box>

      <Box
        sx={{
          padding: '0 12px 12px 12px',
          flexDirection: 'column',
          display: 'flex',
          marginY: '12px',
          ...ScrollBarStylesGenerator(isMobile ? '450px' : '520px', '', '12px'),
        }}
      >
        <Typography
          sx={{
            fontWeight: 500,
            fontSize: 16,
          }}
        >
          Choose your valuation package
        </Typography>
        <Typography
          sx={{
            fontWeight: 400,
            fontSize: 14,
          }}
          color={NewColors().textSecondary}
        >
          Select the level of analysis that best fits your needs
        </Typography>

        <Box sx={{ alignItems: 'center', display: 'flex', marginY: '12px', width: '100%', gap: '12px' }}>
          <Box
            sx={{
              ...BoxShadowStyles,
              backgroundColor: NewColors().cardBackground,
              display: 'flex',
              padding: '12px',
              height: '90px',
              width: '50%',
              gap: '16px',
            }}
          >
            <Box
              sx={{
                backgroundColor: NewColors().blockBackground,
                backgroundImage: `url("${artwork.s3Url}")`,
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'center',
                backgroundSize: 'contain',
                position: 'relative',
                borderRadius: '10px',
                height: '64px',
                width: '64px',
              }}
            />
            <Box sx={{ flexDirection: 'column', display: 'flex', width: '80%' }}>
              <Typography
                sx={{
                  fontWeight: 400,
                  fontSize: 14,
                }}
              >
                {artwork.title}
              </Typography>
              <Typography
                sx={{
                  fontWeight: 400,
                  fontSize: 12,
                }}
                color={NewColors().textSecondary}
              >
                {artwork.artist.name}
              </Typography>
            </Box>
          </Box>

          <Box
            sx={{
              ...BoxShadowStyles,
              backgroundColor: NewColors().cardBackground,
              padding: '12px',
              height: '90px',
              width: '50%',
            }}
          >
            <Box sx={{ justifyContent: 'space-between', alignItems: 'center', display: 'flex', mb: '6px' }}>
              <Box sx={{ alignItems: 'center', display: 'flex', gap: '6px' }}>
                <CurrencyDollarIcon color={NewColors().alternativeColor} size={16} />
                <Typography
                  sx={{
                    fontWeight: 400,
                    fontSize: 14,
                  }}
                >
                  Your AT Credit Balance
                </Typography>
              </Box>
              <Typography
                sx={{
                  fontWeight: 600,
                  fontSize: 16,
                }}
                color={NewColors().primary}
              >
                {userInfo.credits} Credits
              </Typography>
            </Box>
            <Typography
              sx={{
                fontWeight: 400,
                fontSize: 10,
              }}
              color={NewColors().textSecondary}
            >
              Credits will be deducted from your balance upon submission. If you don't have enough credits,
              you'll be prompted to purchase more.
            </Typography>
          </Box>
        </Box>

        <Box sx={{ display: 'flex', width: '100%', gap: '12px' }}>
          <Box
            sx={{
              ...BoxShadowStyles,
              flexDirection: 'column',
              height: 'max-content',
              position: 'relative',
              overflow: 'hidden',
              display: 'flex',
              width: '50%',
            }}
          >
            <Box
              sx={{
                backgroundColor: NewColors().borderColor + 80,
                position: 'absolute',
                height: '100%',
                width: '100%',
                zIndex: '2',
              }}
            ></Box>
            <Box
              sx={{
                backgroundColor: NewColors().alternativeColor + 50,
                flexDirection: 'column',
                padding: '12px',
                display: 'flex',
              }}
            >
              <Typography
                sx={{
                  fontWeight: 600,
                  fontSize: 18,
                }}
              >
                Foundational Valuation
              </Typography>
              <Typography
                sx={{
                  fontWeight: 600,
                  fontSize: 30,
                }}
              >
                85{' '}
                <Typography
                  sx={{
                    fontWeight: 400,
                    fontSize: 14,
                  }}
                  component={'span'}
                >
                  AT Credits
                </Typography>
              </Typography>
            </Box>

            <Box
              sx={{
                flexDirection: 'column',
                display: 'flex',
                padding: '12px',
                gap: '12px',
              }}
            >
              {foundationalFeatures.map((feature) => {
                return (
                  <Box sx={{ alignItems: 'center', display: 'flex', gap: '12px' }} key={feature}>
                    <CheckCircleIcon color={NewColors().alternativeColor} size={16} />
                    <Typography
                      sx={{
                        fontWeight: 400,
                        fontSize: 14,
                      }}
                      color={NewColors().textSecondary}
                    >
                      {feature}
                    </Typography>
                  </Box>
                );
              })}

              <Button
                endIcon={isLoading ? <CircularProgress color="inherit" size={24} /> : <ArrowRightIcon />}
                disabled={userInfo.credits < 250}
                variant="contained"
                sx={{ mt: '24px' }}
                color="success"
                size="small"
                fullWidth
              >
                Select Foundational Valuation
              </Button>
            </Box>
          </Box>

          <Box
            sx={{
              ...BoxShadowStyles,
              flexDirection: 'column',
              height: 'max-content',
              overflow: 'hidden',
              display: 'flex',
              width: '50%',
            }}
          >
            <Box
              sx={{
                backgroundColor: NewColors().primary + 50,
                flexDirection: 'column',
                padding: '12px',
                display: 'flex',
              }}
            >
              <Box sx={{ alignItems: 'center', display: 'flex', gap: '12px' }}>
                <Typography
                  sx={{
                    fontWeight: 600,
                    fontSize: 18,
                  }}
                >
                  Advanced Valuation
                </Typography>
              </Box>
              <Typography
                sx={{
                  fontWeight: 600,
                  fontSize: 30,
                }}
              >
                250{' '}
                <Typography
                  sx={{
                    fontWeight: 400,
                    fontSize: 14,
                  }}
                  component={'span'}
                >
                  AT Credits
                </Typography>
              </Typography>
            </Box>

            <Box
              sx={{
                boxShadow: `0px 0px 10px 0px ${NewColors().primary + 20}`,
                border: `1px solid ${NewColors().primary}`,
                width: 'calc(100% - 24px)',
                justifyContent: 'center',
                alignItems: 'center',
                borderRadius: '16px',
                display: 'flex',
                height: '63px',
                ml: '12px',
                mt: '12px',
              }}
            >
              <Typography
                sx={{
                  fontWeight: 800,
                  fontSize: 14,
                }}
                color={NewColors().primary + 90}
              >
                Everything in Standard
              </Typography>
            </Box>
            <Typography
              sx={{
                textAlign: 'center',
                fontWeight: 600,
                fontSize: 24,
              }}
              color={NewColors().primary}
            >
              +
            </Typography>

            <Box
              sx={{
                flexDirection: 'column',
                padding: '0 12px 12px',
                display: 'flex',
                height: '100%',
                gap: '12px',
              }}
            >
              {advancedFeatures.map((feature) => {
                return (
                  <Box sx={{ alignItems: 'center', display: 'flex', gap: '12px' }} key={feature}>
                    <CheckCircleIcon color={NewColors().primary} size={16} />
                    <Typography
                      sx={{
                        fontWeight: 400,
                        fontSize: 14,
                      }}
                      color={NewColors().textSecondary}
                    >
                      {feature}
                    </Typography>
                  </Box>
                );
              })}

              <Button
                endIcon={isLoading ? <CircularProgress color="inherit" size={24} /> : <ArrowRightIcon />}
                disabled={userInfo.credits < 250}
                onClick={handleValuate280}
                variant="contained"
                sx={{ mt: '24px' }}
                size="small"
                fullWidth
              >
                Select Advanced Valuation
              </Button>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};
