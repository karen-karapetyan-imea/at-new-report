import { CircularProgress, Typography, Button, Box } from '@mui/material';
import { SetStateAction, Dispatch, useState } from 'react';
import { ArrowRightIcon } from '@phosphor-icons/react';
import { toast } from 'react-toastify';

import { SuccessContent } from '../Acquisition/RequestModalContent/SuccessContent';

import { useSingleArtworkContext } from '/src/Contexts/SingleArtworkContext';
import { requestAcquisition } from '/src/services/trackingService';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';
import { formatNumber } from '/src/utils';

type Props = {
  setOpenModal: Dispatch<SetStateAction<boolean>>;
};

export const RequestModalContent = ({ setOpenModal }: Props) => {
  const [isLoading, setIsLoading] = useState(false);
  const [isOpenSuccessContent, setIsOpenSuccessContent] = useState(false);

  const { singleArtworkValuationData, singleArtworkData } = useSingleArtworkContext();

  const { isMobile } = useArtyContext();

  const handleRequestAcquisition = async () => {
    setIsLoading(true);
    try {
      await requestAcquisition({
        submittedPrice: singleArtworkValuationData.finalPriceEstimate.final_price_usd,
        requestType: 'marketplace_listing',
        artworkId: singleArtworkData.id,
      });
      setIsLoading(false);
      setIsOpenSuccessContent(true);
    } catch (error) {
      console.error(error);
      toast.error('Fail');
      setIsLoading(false);
    }
  };

  return (
    <Box sx={{ flexDirection: 'column', display: 'flex', width: '100%' }}>
      <Typography
        sx={{
          width: isMobile ? '90%' : '100%',
          fontSize: isMobile ? 14 : 18,
          fontWeight: 600,
        }}
      >
        Request Marketplace Listing
      </Typography>
      {isOpenSuccessContent ? (
        <SuccessContent isMarketplaceListing={true} setOpenModal={setOpenModal} />
      ) : (
        <>
          <Box
            sx={{
              mt: '16px',
            }}
          >
            <Box
              sx={{
                ...BoxShadowStyles,
                backgroundColor: NewColors().cardBackground,
                padding: '12px',
                display: 'flex',
                width: '100%',
                gap: '24px',
              }}
            >
              <Box
                sx={{
                  backgroundImage: `url("${singleArtworkData.s3Url}")`,
                  backgroundColor: NewColors().blockBackground,
                  backgroundRepeat: 'no-repeat',
                  backgroundPosition: 'center',
                  backgroundSize: 'contain',
                  position: 'relative',
                  borderRadius: '16px',
                  height: '160px',
                  width: '160px',
                }}
              ></Box>
              <Box
                sx={{
                  alignItems: 'flex-start',
                  flexDirection: 'column',
                  display: 'flex',
                  height: '100%',
                  gap: '8px',
                }}
              >
                <Box sx={{ flexDirection: 'column', display: 'flex' }}>
                  <Typography
                    sx={{
                      fontWeight: 400,
                      fontSize: 10,
                    }}
                    color={NewColors().textSecondary}
                  >
                    Artwork Title
                  </Typography>
                  <Typography
                    sx={{
                      fontWeight: isMobile ? 500 : 600,
                      fontSize: isMobile ? 14 : 18,
                    }}
                    color={NewColors().alternativeColor}
                  >
                    {singleArtworkData.title}
                  </Typography>
                </Box>
                <Box sx={{ flexDirection: 'column', display: 'flex' }}>
                  <Typography
                    sx={{
                      fontWeight: 400,
                      fontSize: 10,
                    }}
                    color={NewColors().textSecondary}
                  >
                    Artist
                  </Typography>
                  <Typography
                    sx={{
                      fontWeight: isMobile ? 500 : 600,
                      fontSize: isMobile ? 14 : 18,
                    }}
                  >
                    {singleArtworkData.artist.name}
                  </Typography>
                </Box>
                <Box sx={{ flexDirection: 'column', display: 'flex' }}>
                  <Typography
                    sx={{
                      fontWeight: 400,
                      fontSize: 10,
                    }}
                    color={NewColors().textSecondary}
                  >
                    Indicative Price
                  </Typography>
                  <Typography
                    sx={{
                      fontWeight: isMobile ? 500 : 600,
                      fontSize: isMobile ? 14 : 18,
                    }}
                    color={NewColors().primary}
                  >
                    ${formatNumber(singleArtworkValuationData.finalPriceEstimate.final_price_usd as number)}
                  </Typography>
                </Box>
              </Box>
            </Box>

            <Box
              sx={{
                border: `1px solid ${NewColors().warning}`,
                backgroundColor: NewColors().warning + 20,
                flexDirection: 'column',
                borderRadius: '16px',
                padding: '12px',
                display: 'flex',
                mt: '12px',
              }}
            >
              <Typography
                sx={{
                  fontWeight: 600,
                  fontSize: 16,
                  mb: '8px',
                }}
              >
                What happens next?
              </Typography>
              <Typography
                sx={{
                  fontWeight: 400,
                  fontSize: 14,
                }}
                color={NewColors().textSecondary}
              >
                1. Our team will review your purchase request
              </Typography>
              <Typography
                sx={{
                  fontWeight: 400,
                  fontSize: 14,
                }}
                color={NewColors().textSecondary}
              >
                2. We’ll verify artwork availability and ownership
              </Typography>
              <Typography
                sx={{
                  fontWeight: 400,
                  fontSize: 14,
                }}
                color={NewColors().textSecondary}
              >
                3. You’ll receive details on pricing, authentication, and next steps
              </Typography>
            </Box>
          </Box>
          <Button
            startIcon={
              isLoading ? (
                <CircularProgress color="inherit" size={20} />
              ) : (
                <ArrowRightIcon weight="bold" size={16} />
              )
            }
            onClick={handleRequestAcquisition}
            disabled={isLoading}
            variant="contained"
            sx={{ mt: '16px' }}
            size="large"
            fullWidth
          >
            Submit Request
          </Button>
        </>
      )}
    </Box>
  );
};
