import { CircularProgress, Typography, TextField, Button, Box } from '@mui/material';
import { SetStateAction, Dispatch, useState } from 'react';
import { ArrowRightIcon } from '@phosphor-icons/react';
import DoneIcon from '@mui/icons-material/Done';
import { toast } from 'react-toastify';

import { SuccessContent } from './SuccessContent';
import { AcquisitionType } from '..';

import { ScrollBarStylesGenerator, formatNumber } from '/src/utils';
import { requestAcquisition } from '/src/services/trackingService';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';

const PriceOptions = [
  {
    description: 'Set your own price',
    label: 'Limit Order',
    value: 'Limit',
  },
  {
    description: 'Set at current price',
    label: 'Market Order',
    value: 'Market',
  },
];

type OptionsType = {
  description: string;
  label: string;
  value: string;
};

type Props = {
  setOpenModal: Dispatch<SetStateAction<boolean>>;
  acquisitionData: AcquisitionType | null;
};

export const RequestModalContent = ({ acquisitionData, setOpenModal }: Props) => {
  const [priceType, setPriceType] = useState('Market');
  const [isLoading, setIsLoading] = useState(false);
  const [isOpenSuccessContent, setIsOpenSuccessContent] = useState(false);
  const [price, setPrice] = useState<number>(acquisitionData!.valuationPrice);

  const { isMobile } = useArtyContext();

  const isMarketplaceListing = acquisitionData?.cta.type === 'marketplace_listing';

  const handleChangePriceType = (value: string) => {
    setPriceType(value);
  };

  const handleChangePrice = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setPrice(Number(event.target.value) < 1 ? 1 : Number(event.target.value));
  };

  const handleRequestAcquisition = async () => {
    setIsLoading(true);
    try {
      await requestAcquisition({
        submittedPrice: priceType === 'Market' ? acquisitionData!.valuationPrice : price,
        artworkId: acquisitionData!.artwork.id,
        requestType: acquisitionData!.cta.type,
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
        {isMarketplaceListing ? 'Want to Sell This Artwork?' : 'Want to Buy This Artwork?'}
      </Typography>
      {isOpenSuccessContent ? (
        <SuccessContent isMarketplaceListing={isMarketplaceListing} setOpenModal={setOpenModal} />
      ) : (
        <>
          <Box
            sx={{
              ...ScrollBarStylesGenerator('450px'),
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
                  backgroundImage: `url("${acquisitionData?.artwork.s3Url}")`,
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
                    {acquisitionData?.artwork.title}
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
                    {acquisitionData?.artwork.artist.name}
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
                    ${formatNumber(acquisitionData?.valuationPrice as number)}
                  </Typography>
                </Box>
              </Box>
            </Box>

            <Box
              sx={{
                flexDirection: 'column',
                padding: '12px',
                display: 'flex',
                ...BoxShadowStyles,
                backgroundColor: NewColors().cardBackground,
                mt: '12px',
              }}
            >
              <Typography
                sx={{
                  fontWeight: 500,
                  fontSize: 14,
                }}
              >
                Order Type
              </Typography>

              <Box sx={{ display: 'flex', gap: '12px', mt: '8px' }}>
                {PriceOptions.map((option: OptionsType) => {
                  const isChosen = priceType === option.value;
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
                        height: isMobile ? '120px' : '90px',
                        borderRadius: '16px',
                        position: 'relative',
                        alignItems: 'center',
                        padding: '12px',
                        display: 'flex',
                        width: '50%',
                        gap: '16px',
                      }}
                      onClick={() => {
                        handleChangePriceType(option.value);
                      }}
                      key={option.value}
                    >
                      <Box
                        sx={{
                          flexDirection: 'column',
                          display: 'flex',
                          width: '100%',
                        }}
                      >
                        <Typography
                          sx={{
                            userSelect: 'none',
                            fontWeight: 600,
                            fontSize: 16,
                          }}
                        >
                          {option.label}
                        </Typography>
                        <Typography
                          sx={{
                            userSelect: 'none',
                            fontWeight: 400,
                            fontSize: 14,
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
                            height: isMobile ? '16px' : '24px',
                            width: isMobile ? '16px' : '24px',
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

            {priceType === 'Limit' && (
              <Box
                sx={{
                  flexDirection: 'column',
                  padding: '12px',
                  display: 'flex',
                  ...BoxShadowStyles,
                  backgroundColor: NewColors().cardBackground,
                  mt: '12px',
                }}
              >
                <Typography
                  sx={{
                    fontWeight: 500,
                    fontSize: 14,
                  }}
                >
                  Asking Price
                </Typography>

                <TextField
                  sx={{ width: '100%', mt: '8px', mb: '4px' }}
                  onChange={handleChangePrice}
                  placeholder="Year"
                  autoComplete="off"
                  type="number"
                  value={price}
                  size="small"
                />
                <Typography
                  sx={{
                    fontWeight: 400,
                    fontSize: 10,
                  }}
                  color={NewColors().textSecondary}
                >
                  Market price: ${acquisitionData?.valuationPrice}
                </Typography>
              </Box>
            )}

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
                {isMarketplaceListing ? 'What happens next?' : 'How it works?'}
              </Typography>
              <Typography
                sx={{
                  fontWeight: 400,
                  fontSize: 14,
                }}
                color={NewColors().textSecondary}
              >
                1.{' '}
                {isMarketplaceListing
                  ? 'Our team will review your purchase request'
                  : 'Your sell order will be listed on the marketplace'}
              </Typography>
              <Typography
                sx={{
                  fontWeight: 400,
                  fontSize: 14,
                }}
                color={NewColors().textSecondary}
              >
                2.{' '}
                {isMarketplaceListing
                  ? 'We’ll verify artwork availability and ownership'
                  : 'Buyers can place offers or purchase at your asking price'}
              </Typography>
              <Typography
                sx={{
                  fontWeight: 400,
                  fontSize: 14,
                }}
                color={NewColors().textSecondary}
              >
                3.{' '}
                {isMarketplaceListing
                  ? 'You’ll receive details on pricing, authentication, and next steps'
                  : 'You’ll be notified when there’s interest in your artwork'}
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
            {isMarketplaceListing ? 'Submit Request' : 'Place Sell Order'}
          </Button>
        </>
      )}
    </Box>
  );
};
