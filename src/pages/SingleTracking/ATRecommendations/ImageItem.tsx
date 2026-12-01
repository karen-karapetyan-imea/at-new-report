import { Typography, Tooltip, Button, Box } from '@mui/material';
import { SetStateAction, Dispatch, useState } from 'react';
import { ArrowRightIcon } from '@phosphor-icons/react';

// import { ExternalArtworkSidebarContent } from './ExternalArtworkSidebarContent';
import { RequestModalContent } from './RequestModalContent';
import { RecommendationType } from '../constants';

// import { CommonSideBar } from '/src/common/components/UI-Components/CommonSideBar';
import { CommonModal } from '/src/common/components/UI-Components/CommonModal';
// import { useOrganizationContext } from '/src/Contexts/OrganizationContext';
// import { getExternalArtwork } from '/src/services/trackingService';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';
import { cardHoverSx } from '/src/common/motion';

type Props = {
  setIsLoadingExternalArtworkData: Dispatch<SetStateAction<boolean>>;
  isLoadingExternalArtworkData: boolean;
  artwork: RecommendationType;
  selectedArtworkId: string;
};

export const ImageItem = ({
  selectedArtworkId,
  // setIsLoadingExternalArtworkData,
  // isLoadingExternalArtworkData,
  artwork,
}: Props) => {
  const [openModal, setOpenModal] = useState(false);

  // const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  // const [isLoading, setIsLoading] = useState(false);
  // const [externalArtworkData, setExternalArtworkData] = useState<ExternalArtworkDataType | null>(null);

  const { isMobile } = useArtyContext();
  // const { currentWorkspaceUserRole } = useOrganizationContext();

  // const toggleDrawer = () => {
  //   setIsDrawerOpen(!isDrawerOpen);
  // };

  // const getExternalArtworkData = async () => {
  //   setIsLoading(true);
  //   setIsLoadingExternalArtworkData(true);
  //   try {
  //     const { data } = await getExternalArtwork(artwork.externalArtworkId);
  //     toggleDrawer();
  //     setExternalArtworkData(data);
  //   } catch (error) {
  //     console.error(error);
  //     toast.error('Fail');
  //   } finally {
  //     setIsLoading(false);
  //     setIsLoadingExternalArtworkData(false);
  //   }
  // };

  // const handleAcquireArtwork = () => {
  //   toast.success(
  //     'Our team will reach out to you as soon as possible with more details about acquiring this artwork',
  //   );
  // };

  const handleOpenModal = () => {
    setOpenModal(true);
  };

  return (
    <>
      <Box
        sx={{
          backgroundColor: NewColors().mineBackground,
          flexDirection: 'column',
          display: 'flex',
          ...BoxShadowStyles,
          ...cardHoverSx(),
          overflow: 'hidden',
          width: '100%',
        }}
      >
        <Box
          sx={{
            backgroundImage: `url("${artwork.artworkImageUrl}")`,
            backgroundColor: NewColors().blockBackground,
            height: isMobile ? '120px' : '216px',
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'center',
            backgroundSize: 'contain',
            position: 'relative',
            width: '100%',
          }}
        >
          {artwork?.isBestMatch && (
            <Box
              sx={{
                backgroundColor: NewColors().alternativeColor,
                position: 'absolute',
                borderRadius: '8px',
                padding: '2px 8px',
                right: '4px',
                top: '4px',
              }}
            >
              <Typography
                sx={{
                  fontWeight: 500,
                  fontSize: 10,
                }}
              >
                Best Match
              </Typography>
            </Box>
          )}
        </Box>
        <Box
          sx={{
            backgroundColor: NewColors().cardBackground,
            justifyContent: 'space-between',
            flexDirection: 'column',
            padding: '12px',
            display: 'flex',
          }}
        >
          <Tooltip
            slotProps={{
              tooltip: {
                sx: {
                  border: `1px solid ${NewColors().borderColor}`,
                  bgcolor: NewColors().mineBackground,
                  maxWidth: isMobile ? 400 : 800,
                },
              },
            }}
            title={
              <Typography
                sx={{
                  fontSize: 10,
                }}
                color={NewColors().textPrimary}
              >
                {artwork.artworkTitle}
              </Typography>
            }
            placement="top-end"
          >
            <Typography
              sx={{
                fontSize: isMobile ? 14 : 16,
                WebkitBoxOrient: 'vertical',
                textOverflow: 'ellipsis',
                display: '-webkit-box',
                overflow: 'hidden',
                WebkitLineClamp: 2,
                fontWeight: 500,
                height: '48px',
              }}
            >
              {artwork.artworkTitle}
            </Typography>
          </Tooltip>
          <Typography
            sx={{
              fontSize: isMobile ? 10 : 12,
              fontWeight: 400,
              mt: '4px',
              mb: '8px',
            }}
            color={NewColors().textSecondary}
          >
            {artwork.artistName}
          </Typography>
          {/* <Button
            endIcon={
              isLoading ? (
                <CircularProgress color="inherit" size={18} />
              ) : (
                <ArrowRightIcon weight="bold" size={16} />
              )
            }
            disabled={isLoading || isLoadingExternalArtworkData}
            onClick={getExternalArtworkData}
            variant="contained"
            sx={{ mt: '12px' }}
            fullWidth
          >
            {isMobile ? 'View' : 'View Details'}
          </Button> */}
          {/* <Button
            endIcon={
              isLoading ? (
                <CircularProgress color="inherit" size={18} />
              ) : (
                <ArrowRightIcon weight="bold" size={16} />
              )
            }
            disabled={isLoading || isLoadingExternalArtworkData || currentWorkspaceUserRole === VIEWER}
            onClick={handleOpenModal}
            variant="contained"
            sx={{ mt: '12px' }}
            fullWidth
          >
            {isMobile ? 'Acquire' : 'Acquire Artwork'}
          </Button> */}
          <Button
            endIcon={<ArrowRightIcon weight="bold" size={16} />}
            onClick={handleOpenModal}
            variant="contained"
            sx={{ mt: '12px' }}
            fullWidth
          >
            {isMobile ? 'Acquire' : 'Acquire Artwork'}
          </Button>
        </Box>
      </Box>
      <CommonModal
        modalContent={
          <RequestModalContent
            selectedArtworkId={selectedArtworkId}
            setOpenModal={setOpenModal}
            artwork={artwork}
          />
        }
        setOpenModal={setOpenModal}
        open={openModal}
        padding="12px"
        width="650px"
      />
      {/* <CommonSideBar toggleDrawer={toggleDrawer} isOpen={isDrawerOpen}>
        <ExternalArtworkSidebarContent
          externalArtworkData={externalArtworkData!}
          toggleDrawer={toggleDrawer}
        />
      </CommonSideBar> */}
    </>
  );
};
