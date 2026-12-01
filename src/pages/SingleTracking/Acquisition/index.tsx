import { CircularProgress, Typography, Button, Box } from '@mui/material';
import { CurrencyDollarIcon } from '@phosphor-icons/react';
import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';

import { RequestModalContent } from './RequestModalContent';
import { ArtworkType } from '../../Artworks/constants';

import { CommonModal } from '/src/common/components/UI-Components/CommonModal';
import { useOrganizationContext } from '/src/Contexts/OrganizationContext';
import { getAcquisitionData } from '/src/services/trackingService';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { BoxShadowStyles, VIEWER } from '/src/constants';
import { NewColors } from '/src/globalStyles/colors';
import { formatNumber } from '/src/utils';

export type AcquisitionType = {
  cta: {
    label: string;
    type: string;
  };
  valuationPrice: number;
  isOwnedByUser: boolean;
  artwork: ArtworkType;
  artworkPrice: number;
};

type Props = { trackingSessionCenterData: object; selectedArtworkId: string };

export const Acquisition = ({ trackingSessionCenterData, selectedArtworkId }: Props) => {
  const [openModal, setOpenModal] = useState(false);
  const [isLoadingArtworkData, setIsLoadingArtworkData] = useState(true);
  const [acquisitionData, setAcquisitionData] = useState<AcquisitionType | null>(null);

  const { isMobile } = useArtyContext();
  const { currentWorkspaceUserRole } = useOrganizationContext();

  const getAcquisition = async () => {
    setIsLoadingArtworkData(true);
    try {
      const { data } = await getAcquisitionData(selectedArtworkId);
      setAcquisitionData(data);
    } catch (error) {
      console.error(error);
      toast.error('Fail');
    } finally {
      setIsLoadingArtworkData(false);
    }
  };

  const handleOpenRequestModal = () => {
    setOpenModal(true);
  };

  useEffect(() => {
    getAcquisition();
  }, [selectedArtworkId]);

  return (
    <>
      <Box sx={{ width: '100%', ...BoxShadowStyles, overflow: 'hidden' }}>
        {isLoadingArtworkData ? (
          <Box
            sx={{
              justifyContent: 'center',
              flexDirection: 'column',
              alignItems: 'center',
              height: '514px',
              display: 'flex',
              width: '100%',
              gap: '6px',
            }}
          >
            <CircularProgress size={36} />
            <Typography color={NewColors().primary}>Loading Data</Typography>
          </Box>
        ) : (
          <Box
            sx={{
              padding: '12px',
              width: '100%',
            }}
          >
            <Typography
              sx={{
                fontWeight: 500,
                fontSize: 16,
              }}
            >
              Acquisition
            </Typography>
            <Box
              sx={{ flexDirection: isMobile ? 'column' : 'row', display: 'flex', width: '100%', gap: '12px' }}
            >
              <Box
                sx={{
                  backgroundColor: NewColors().cardBackground,
                  width: isMobile ? '100%' : '70%',
                  display: 'flex',
                  padding: '12px',
                  mt: '12px',
                  ...BoxShadowStyles,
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
                    cursor: 'zoom-in',
                    height: '100px',
                    width: '100px',
                  }}
                  //  @ts-ignore *
                  onClick={() => openImage(acquisitionData?.artwork.s3Url, acquisitionData?.artwork.title)}
                ></Box>
                <Box
                  sx={{
                    justifyContent: 'space-between',
                    width: 'calc(100% - 100px)',
                    alignItems: 'center',
                    paddingRight: '24px',
                    flexWrap: 'wrap',
                    display: 'flex',
                    height: '100%',
                    gap: '12px',
                    ml: '16px',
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
                      {acquisitionData?.artwork.artist.name}
                    </Typography>
                    <Typography
                      sx={{
                        fontWeight: isMobile ? 500 : 600,
                        fontSize: isMobile ? 10 : 14,
                      }}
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
                      Medium
                    </Typography>
                    <Typography
                      sx={{
                        fontWeight: isMobile ? 500 : 600,
                        fontSize: isMobile ? 10 : 14,
                      }}
                    >
                      {/* @ts-ignore */}
                      {trackingSessionCenterData?.medium}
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
                      Size
                    </Typography>
                    <Typography
                      sx={{
                        fontWeight: isMobile ? 500 : 600,
                        fontSize: isMobile ? 10 : 14,
                        textAlign: 'right',
                      }}
                    >
                      {/* @ts-ignore */}
                      {trackingSessionCenterData?.size}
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
                      Date
                    </Typography>
                    <Typography
                      sx={{
                        fontWeight: isMobile ? 500 : 600,
                        fontSize: isMobile ? 10 : 14,
                        textAlign: 'right',
                      }}
                    >
                      {/* @ts-ignore */}
                      {trackingSessionCenterData?.year}
                    </Typography>
                  </Box>
                </Box>
              </Box>

              <Box
                sx={{
                  backgroundColor: NewColors().cardBackground,
                  width: isMobile ? '100%' : '30%',
                  mt: isMobile ? '0px' : '12px',
                  flexDirection: 'column',
                  display: 'flex',
                  padding: '12px',
                  ...BoxShadowStyles,
                }}
              >
                <Typography
                  sx={{
                    fontSize: 12,
                  }}
                  color={NewColors().textSecondary}
                >
                  Indicative Market Price
                </Typography>
                <Typography
                  sx={{
                    fontWeight: 600,
                    fontSize: 32,
                  }}
                  color={NewColors().alternativeColor}
                >
                  ${acquisitionData?.artworkPrice ? formatNumber(acquisitionData?.artworkPrice) : '-'}
                </Typography>
                <Typography
                  sx={{
                    fontSize: 12,
                  }}
                  color={NewColors().textSecondary}
                >
                  Based on latest verified auction and private transactions.
                </Typography>
              </Box>
            </Box>

            <Box
              sx={{
                alignItems: isMobile ? 'flex-start' : 'flex-end',
                flexDirection: 'column',
                display: 'flex',
                mt: '12px',
                gap: '8px',
              }}
            >
              <Box
                sx={{
                  justifyContent: isMobile ? 'flex-start' : 'flex-end',
                  flexDirection: isMobile ? 'column' : 'row',
                  display: 'flex',
                  width: '100%',
                  gap: '12px',
                }}
              >
                <Button
                  startIcon={<CurrencyDollarIcon weight="bold" size={16} />}
                  sx={{ width: isMobile ? '100%' : 'max-content' }}
                  disabled={currentWorkspaceUserRole === VIEWER}
                  onClick={handleOpenRequestModal}
                  variant="contained"
                  color="success"
                  size="large"
                >
                  {acquisitionData?.cta.type === 'marketplace_listing'
                    ? 'Request Marketplace Listing'
                    : 'Request to Buy'}
                </Button>
                <Button
                  sx={{ width: isMobile ? '100%' : 'max-content' }}
                  onClick={handleOpenRequestModal}
                  variant="contained"
                  color="secondary"
                  size="large"
                  disabled
                >
                  Fractional Purchase
                </Button>
              </Box>
              <Typography
                sx={{
                  fontSize: 10,
                }}
                color={NewColors().textSecondary}
              >
                No Available for this Artwork
              </Typography>
            </Box>
          </Box>
        )}
      </Box>
      <CommonModal
        modalContent={<RequestModalContent acquisitionData={acquisitionData} setOpenModal={setOpenModal} />}
        setOpenModal={setOpenModal}
        open={openModal}
        padding="12px"
        width="650px"
      />
    </>
  );
};
