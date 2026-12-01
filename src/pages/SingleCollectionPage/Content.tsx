import { CircularProgress, Typography, Button, Box } from '@mui/material';
import { SetStateAction, Dispatch, useState } from 'react';
import { ImageSquareIcon } from '@phosphor-icons/react';
import CircleIcon from '@mui/icons-material/Circle';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence } from 'motion/react';
import AddIcon from '@mui/icons-material/Add';
import { toast } from 'react-toastify';

import { ValuationSStatusEnum, ArtworkType } from '../Artworks/constants';
import { ChooseArtworksModalContent } from './ChooseArtworksModalContent';
import { CollectionItemType } from '../Collections/constants';

import { FadeInBackgroundImage } from '/src/common/components/UI-Components/FadeInBackgroundImage';
import { AnimatedGridItem, cardHoverSx, enterSx, pulseSx } from '/src/common/motion';
import { CommonModal } from '/src/common/components/UI-Components/CommonModal';
import { useOrganizationContext } from '/src/Contexts/OrganizationContext';
import { getAllArtworks } from '/src/services/artworksService';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { BoxShadowStyles, VIEWER } from '/src/constants';
import { NewColors } from '/src/globalStyles/colors';

type Props = {
  setReloadPage: Dispatch<SetStateAction<boolean>>;
  singleCollection: CollectionItemType | null;
};

export const Content = ({ singleCollection, setReloadPage }: Props) => {
  const [isLoadingArtworks, setIsLoadingArtworks] = useState(false);
  const [artworksData, setArtworksData] = useState<[] | ArtworkType[]>([]);
  const [openChooseArtworksModal, setOpenChooseArtworksModal] = useState(false);

  const { isMobile } = useArtyContext();
  const { currentWorkspaceUserRole } = useOrganizationContext();

  const handleOpenChooseArtworkModal = async () => {
    setIsLoadingArtworks(true);
    try {
      const { data } = await getAllArtworks({
        pageSize: 100,
        page: 1,
      });

      const secondIds = new Set(singleCollection?.artworks.map((item) => item.id));
      const filteredArray = data.items.filter((item: ArtworkType) => !secondIds.has(item.id));

      setArtworksData(filteredArray);
      setOpenChooseArtworksModal(true);
    } catch (error) {
      console.error(error);
      toast.error('Fail');
    } finally {
      setIsLoadingArtworks(false);
    }
  };

  const generateContent = (valuationStatus: string) => {
    switch (valuationStatus) {
      case ValuationSStatusEnum.PENDING:
        return (
          <Box
            sx={{
              backgroundColor: NewColors().textSecondary + 20,
              alignItems: 'center',
              width: 'max-content',
              borderRadius: '6px',
              padding: '2px 8px',
              display: 'flex',
              gap: '4px',
            }}
          >
            <CircleIcon sx={{ color: NewColors().textSecondary, fontSize: '6px' }} />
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
              alignItems: 'center',
              width: 'max-content',
              borderRadius: '6px',
              padding: '2px 8px',
              display: 'flex',
              gap: '4px',
            }}
          >
            <Box sx={{ ...pulseSx(NewColors().primary), borderRadius: '50%', display: 'flex' }}>
              <CircleIcon sx={{ color: NewColors().primary, fontSize: '6px' }} />
            </Box>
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
              alignItems: 'center',
              width: 'max-content',
              borderRadius: '6px',
              padding: '2px 8px',
              display: 'flex',
              gap: '4px',
            }}
          >
            <CircleIcon sx={{ color: NewColors().alternativeColor, fontSize: '6px' }} />
            <Typography
              sx={{
                fontWeight: 500,
                fontSize: 10,
              }}
              color={NewColors().alternativeColor}
            >
              Evaluated
            </Typography>
          </Box>
        );
      case ValuationSStatusEnum.FAILED:
      case ValuationSStatusEnum.REJECTED:
        return (
          <Box
            sx={{
              backgroundColor: NewColors().invalid + 20,
              alignItems: 'center',
              width: 'max-content',
              borderRadius: '6px',
              padding: '2px 8px',
              display: 'flex',
              gap: '4px',
            }}
          >
            <CircleIcon sx={{ color: NewColors().invalid, fontSize: '6px' }} />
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

  const navigate = useNavigate();

  const handleGoToArtworkPage = (artworkId: string) => {
    navigate(`/artworks/artwork/${artworkId}`);
  };

  return (
    <Box sx={{ flexDirection: 'column', padding: '12px', display: 'flex', width: '100%', mt: '16px' }}>
      <Box
        sx={{
          justifyContent: 'space-between',
          alignItems: 'center',
          display: 'flex',
          mb: '12px',
        }}
      >
        <Typography
          sx={{
            fontWeight: isMobile ? 600 : 700,
            fontSize: isMobile ? 12 : 18,
          }}
        >
          Artworks in this Collection ({singleCollection?.artworks.length})
        </Typography>
        <Button
          startIcon={
            isLoadingArtworks ? <CircularProgress size={isMobile ? 14 : 18} color="inherit" /> : <AddIcon />
          }
          disabled={isLoadingArtworks || currentWorkspaceUserRole === VIEWER}
          onClick={handleOpenChooseArtworkModal}
          variant="contained"
          size="small"
        >
          {isMobile ? 'Add' : 'Add Artworks'}
        </Button>
      </Box>

      {singleCollection?.artworks.length == 0 ? (
        <Box
          sx={[
            {
              ...enterSx('fadeUp'),
              backgroundColor: NewColors().cardBackground,
              flexDirection: 'column',
              alignItems: 'center',
              display: 'flex',
              padding: '12px',
              ...BoxShadowStyles,
              mt: isMobile ? '' : '8px',
              width: '100%',
            },
          ]}
        >
          <ImageSquareIcon color={NewColors().primary} size={40} />
          <Typography
            sx={{
              fontSize: isMobile ? 14 : 18,
              fontWeight: 600,
              mt: '12px',
            }}
          >
            No artworks yet
          </Typography>
          <Typography
            sx={{
              textAlign: 'center',
              fontWeight: 400,
              fontSize: 16,
              mb: '24px',
            }}
            color={NewColors().textSecondary}
          >
            Add artworks to start organizing this collection
          </Typography>
          <Button
            startIcon={isLoadingArtworks ? <CircularProgress color="inherit" size={18} /> : <AddIcon />}
            disabled={currentWorkspaceUserRole === VIEWER}
            onClick={handleOpenChooseArtworkModal}
            variant="contained"
            size="small"
          >
            Add Your First Artwork
          </Button>
        </Box>
      ) : (
        <Box
          sx={{
            gridTemplateColumns: isMobile
              ? 'repeat(auto-fill, minmax(150px, 1fr))'
              : 'repeat(auto-fill, minmax(200px, 1fr))',
            justifyContent: 'space-between',
            columnGap: '12px',
            paddingY: '12px',
            display: 'grid',
            rowGap: '12px',
            width: '100%',
            gap: '12px',
          }}
        >
          <AnimatePresence mode="popLayout">
            {singleCollection?.artworks.map((artwork, index) => {
              return (
                <AnimatedGridItem key={artwork.id} index={index}>
                  <Box
                    sx={{
                      backgroundColor: NewColors().cardBackground,
                      flexDirection: 'column',
                      cursor: 'pointer',
                      display: 'flex',
                      ...BoxShadowStyles,
                      ...cardHoverSx(),
                      overflow: 'hidden',
                      height: '100%',
                      width: '100%',
                    }}
                    onClick={() => {
                      handleGoToArtworkPage(artwork.id);
                    }}
                  >
                    <FadeInBackgroundImage
                      sx={{ height: isMobile ? '140px' : '216px', cursor: 'pointer', width: '100%' }}
                      src={artwork.s3Url}
                    >
                      <Box
                        sx={{
                          WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 50%)',
                          maskImage: 'linear-gradient(to bottom, transparent 0%, black 50%)',
                          backdropFilter: 'blur(3px)',
                          alignItems: 'flex-end',
                          position: 'absolute',
                          display: 'flex',
                          height: '44px',
                          bottom: 0,
                          right: 0,
                          left: 0,
                        }}
                      />
                    </FadeInBackgroundImage>
                    <Box sx={{ padding: '12px' }}>
                      <Typography
                        sx={{
                          fontSize: isMobile ? 14 : 16,
                          fontWeight: 500,
                        }}
                      >
                        {artwork.title}
                      </Typography>
                      <Typography
                        sx={{
                          fontSize: isMobile ? 10 : 12,
                          fontWeight: 400,
                          mt: '4px',
                          mb: '8px',
                        }}
                        color={NewColors().textSecondary}
                      >
                        {artwork.artist.name}
                      </Typography>
                      {generateContent(artwork.valuationStatus)}
                    </Box>
                  </Box>
                </AnimatedGridItem>
              );
            })}
          </AnimatePresence>
        </Box>
      )}

      <CommonModal
        modalContent={
          <ChooseArtworksModalContent
            setOpenChooseArtworksModal={setOpenChooseArtworksModal}
            collectionId={singleCollection!.id}
            setReloadPage={setReloadPage}
            artworksData={artworksData}
          />
        }
        setOpenModal={setOpenChooseArtworksModal}
        open={openChooseArtworksModal}
        width="904px"
        padding="0"
      />
    </Box>
  );
};
