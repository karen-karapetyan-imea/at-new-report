import { CircularProgress, Typography, Button, Box } from '@mui/material';
import { CurrencyDollarIcon } from '@phosphor-icons/react';
import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';

import { RequestModalContent } from './RequestModalContent';
import { ArtworkType } from '../../Artworks/constants';

import { CommonModal } from '/src/common/components/UI-Components/CommonModal';
import { useOrganizationContext } from '/src/Contexts/OrganizationContext';
import { getAcquisitionData } from '/src/services/trackingService';
import { BoxShadowStyles, VIEWER } from '/src/constants';
import { NewColors } from '/src/globalStyles/colors';
import { formatNumber } from '/src/utils';

type Props = { selectedArtworkId: string };

export type AcquisitionType = {
  cta: {
    label: string;
    type: string;
  };
  valuationPrice: number;
  isOwnedByUser: boolean;
  artwork: ArtworkType;
  artworkPrice: null;
};

export const Acquisition = ({ selectedArtworkId }: Props) => {
  const [openModal, setOpenModal] = useState(false);
  const [isLoadingArtworkData, setIsLoadingArtworkData] = useState(true);
  const [acquisitionData, setAcquisitionData] = useState<AcquisitionType | null>(null);

  const { currentWorkspaceUserRole } = useOrganizationContext();

  const isMarketplaceListing = acquisitionData?.cta.type === 'marketplace_listing';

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
              alignItems: 'center',
              height: '514px',
              display: 'flex',
              width: '100%',
            }}
          >
            <CircularProgress size={36} />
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
              sx={{
                backgroundColor: NewColors().cardBackground,
                flexDirection: 'column',
                display: 'flex',
                padding: '12px',
                mt: '12px',
                ...BoxShadowStyles,
              }}
            >
              <Typography
                sx={{
                  fontSize: 12,
                }}
                color={NewColors().textSecondary}
              >
                {isMarketplaceListing ? 'Want to Sell This Artwork' : 'Want to Buy This Artwork?'}
              </Typography>
              <Typography
                sx={{
                  fontWeight: 600,
                  fontSize: 32,
                }}
                color={NewColors().alternativeColor}
              >
                ${formatNumber(acquisitionData?.valuationPrice as number)}
              </Typography>
              <Typography
                sx={{
                  fontSize: 12,
                }}
                color={NewColors().textSecondary}
              >
                {isMarketplaceListing
                  ? 'Your valuation report gives you a stronger foundation to explore listing this artwork on the ArtyTraders marketplace.'
                  : 'Use this valuation report to express buying interest and let ArtyTraders help you explore access to this artwork or similar opportunities.'}
              </Typography>
              <Box sx={{ display: 'flex', width: '100%', mt: '16px' }}>
                <Button
                  startIcon={<CurrencyDollarIcon weight="bold" size={16} />}
                  disabled={currentWorkspaceUserRole === VIEWER}
                  onClick={handleOpenRequestModal}
                  variant="contained"
                  color="success"
                  size="large"
                >
                  {isMarketplaceListing ? 'Request Marketplace Listing' : 'Request to Buy'}
                </Button>
              </Box>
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
