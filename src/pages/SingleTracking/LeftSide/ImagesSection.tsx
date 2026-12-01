import { CircularProgress, Typography, Button, Box } from '@mui/material';
import { TrendUpIcon, InfoIcon } from '@phosphor-icons/react';
import DoneIcon from '@mui/icons-material/Done';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

import { ValuationSStatusEnum, ArtworkType } from '../../Artworks/constants';
import { CollectionItemType } from '../../Collections/constants';
import { ValuationModal } from './ValuationModal';

import { CommonModal } from '/src/common/components/UI-Components/CommonModal';
import { ScrollBarStylesGenerator } from '/src/utils';
import { NewColors } from '/src/globalStyles/colors';

type Props = {
  setSelectedArtworkId: React.Dispatch<React.SetStateAction<string>>;
  setReloadPage: React.Dispatch<React.SetStateAction<boolean>>;
  singleCollection: CollectionItemType | null;
  isLoadingTrackingSession: boolean;
  selectedArtworkId: string;
};

export const ImagesSection = ({
  isLoadingTrackingSession,
  setSelectedArtworkId,
  selectedArtworkId,
  singleCollection,
  setReloadPage,
}: Props) => {
  const [openModal, setOpenModal] = useState(false);
  const [selectedArtworkToValuate, setSelectedArtworkToValuate] = useState<ArtworkType | null>(null);

  const navigate = useNavigate();

  const generateContent = (valuationStatus: string) => {
    switch (valuationStatus) {
      case ValuationSStatusEnum.PENDING:
        return (
          <Box
            sx={{
              backgroundColor: NewColors().textSecondary + 20,
              borderRadius: '6px',
              padding: '2px 8px',
            }}
          >
            <Typography
              sx={{
                fontWeight: 500,
                fontSize: 10,
              }}
              color={NewColors().textSecondary}
            >
              Not Evaluated
            </Typography>
          </Box>
        );
      case ValuationSStatusEnum.IN_PROGRESS:
      case ValuationSStatusEnum.COMPLETED:
        return (
          <Box
            sx={{
              backgroundColor: NewColors().primary + 20,
              borderRadius: '6px',
              padding: '2px 8px',
            }}
          >
            <Typography
              sx={{
                fontWeight: 500,
                fontSize: 10,
              }}
              color={NewColors().primary}
            >
              Processing
            </Typography>
          </Box>
        );
      case ValuationSStatusEnum.APPROVED:
        return (
          <Box
            sx={{
              backgroundColor: NewColors().alternativeColor + 20,
              borderRadius: '6px',
              padding: '2px 8px',
            }}
          >
            <Typography
              sx={{
                fontWeight: 500,
                fontSize: 10,
              }}
              color={NewColors().alternativeColor}
            >
              Completed
            </Typography>
          </Box>
        );
      case ValuationSStatusEnum.FAILED:
      case ValuationSStatusEnum.REJECTED:
        return (
          <Box
            sx={{
              backgroundColor: NewColors().invalid + 20,
              borderRadius: '6px',
              padding: '2px 8px',
            }}
          >
            <Typography
              sx={{
                fontWeight: 500,
                fontSize: 10,
              }}
              color={NewColors().invalid}
            >
              Rejected
            </Typography>
          </Box>
        );
      default:
        return null;
    }
  };

  const handleOpenModal = (artwork: ArtworkType) => {
    setSelectedArtworkToValuate(artwork);
    setOpenModal(true);
  };

  const handleSelectedArtwork = (id: string) => {
    setSelectedArtworkId(id);
  };
  const handleGoToArtwork = (id: string) => {
    navigate(`/artworks/artwork/${id}`);
  };

  return (
    <>
      <Box
        sx={{
          flexDirection: 'column',
          display: 'flex',
          gap: '12px',
          ...ScrollBarStylesGenerator('769px', '', '4px'),
        }}
      >
        {singleCollection?.artworks.map((artwork: ArtworkType) => {
          return (
            <Box
              sx={{
                border: `1px solid ${selectedArtworkId === artwork.id ? NewColors().primary + 30 : NewColors().borderColor}`,
                boxShadow: `0px 0px 10px 0px ${selectedArtworkId === artwork.id ? NewColors().primary + 40 : '#6b728038'}`,
                backgroundColor: NewColors().cardBackground,
                flexDirection: 'column',
                borderRadius: '16px',
                overflow: 'hidden',
                display: 'flex',
                width: '100%',
                flexShrink: 0,
              }}
              key={artwork.id}
            >
              <Box
                sx={{
                  backgroundColor: NewColors().blockBackground,
                  backgroundImage: `url("${artwork.s3Url}")`,
                  backgroundRepeat: 'no-repeat',
                  backgroundPosition: 'center',
                  backgroundSize: 'contain',
                  position: 'relative',
                  height: '120px',
                  width: '100%',
                }}
              >
                {selectedArtworkId === artwork.id && (
                  <Box
                    sx={{
                      backgroundColor: NewColors().primary,
                      transform: 'translate(-50%, -50%)',
                      justifyContent: 'center',
                      alignItems: 'center',
                      position: 'absolute',
                      borderRadius: '50%',
                      display: 'flex',
                      height: '32px',
                      width: '32px',
                      left: '50%',
                      top: '50%',
                    }}
                  >
                    <DoneIcon sx={{ color: 'white' }} />
                  </Box>
                )}
              </Box>
              <Box sx={{ padding: '8px' }}>
                <Typography
                  sx={{
                    fontWeight: 600,
                    fontSize: 16,
                  }}
                >
                  {artwork.title}
                </Typography>
                <Typography
                  sx={{
                    fontWeight: 400,
                    fontSize: 14,
                    mt: '2px',
                  }}
                  color={NewColors().textSecondary}
                >
                  {artwork.artist.name}
                </Typography>
                <Box
                  sx={{ justifyContent: 'space-between', alignItems: 'center', display: 'flex', mt: '4px' }}
                >
                  <Typography
                    sx={{
                      fontWeight: 400,
                      fontSize: 12,
                    }}
                    color={NewColors().textSecondary}
                    component={'span'}
                  >
                    Valuation Status
                  </Typography>
                  {generateContent(artwork.valuationStatus)}
                </Box>
                {artwork.valuationStatus === ValuationSStatusEnum.PENDING && (
                  <Box
                    sx={{
                      border: `1px solid ${NewColors().primary}`,
                      background: NewColors().primary + 20,
                      borderRadius: '16px',
                      display: 'flex',
                      padding: '12px',
                      gap: '6px',
                      mt: '16px',
                    }}
                  >
                    <InfoIcon color={NewColors().primary} size={22} />
                    <Typography
                      sx={{
                        width: 'calc(100% - 25px)',
                        fontWeight: 400,
                        fontSize: 12,
                      }}
                      color={NewColors().primary}
                      component={'span'}
                    >
                      This artwork cannot be tracked because it has not been evaluated yet. Please evaluate
                      the artwork first in order to track it.
                    </Typography>
                  </Box>
                )}
                <Button
                  startIcon={
                    isLoadingTrackingSession ? (
                      selectedArtworkId === artwork.id ? (
                        <CircularProgress color="inherit" size={18} />
                      ) : (
                        <TrendUpIcon size={18} />
                      )
                    ) : (
                      <TrendUpIcon size={18} />
                    )
                  }
                  disabled={
                    artwork.valuationStatus !== ValuationSStatusEnum.APPROVED ||
                    selectedArtworkId === artwork.id ||
                    isLoadingTrackingSession
                  }
                  onClick={() => handleSelectedArtwork(artwork.id)}
                  sx={{ mt: '12px' }}
                  variant="contained"
                  color="success"
                  size="small"
                  fullWidth
                >
                  Track
                </Button>
                <Button
                  onClick={() =>
                    artwork.valuationStatus === ValuationSStatusEnum.PENDING
                      ? handleOpenModal(artwork)
                      : handleGoToArtwork(artwork.id)
                  }
                  disabled={
                    artwork.valuationStatus !== ValuationSStatusEnum.APPROVED &&
                    artwork.valuationStatus !== ValuationSStatusEnum.PENDING
                  }
                  startIcon={<TrendUpIcon size={18} />}
                  variant="contained"
                  sx={{ mt: '8px' }}
                  size="small"
                  fullWidth
                >
                  {artwork.valuationStatus === ValuationSStatusEnum.PENDING
                    ? 'Evaluate Artwork'
                    : 'View Report'}
                </Button>
              </Box>
            </Box>
          );
        })}
      </Box>
      <CommonModal
        modalContent={<ValuationModal artwork={selectedArtworkToValuate!} setReloadPage={setReloadPage} />}
        setOpenModal={setOpenModal}
        open={openModal}
        padding="0px"
        width="760px"
      />
    </>
  );
};
