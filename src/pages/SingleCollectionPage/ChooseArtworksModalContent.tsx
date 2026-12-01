import AddCircleOutlineOutlinedIcon from '@mui/icons-material/AddCircleOutlineOutlined';
import { CircularProgress, Typography, Button, Box } from '@mui/material';
import { SetStateAction, Dispatch, useState } from 'react';
import { ImageSquareIcon } from '@phosphor-icons/react';
import DoneIcon from '@mui/icons-material/Done';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

import { ArtworkType } from '../Artworks/constants';

import { addArtworksToCollection } from '/src/services/collectionsService';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { ScrollBarStylesGenerator } from '/src/utils';
import { NewColors } from '/src/globalStyles/colors';

type Props = {
  setOpenChooseArtworksModal: Dispatch<SetStateAction<boolean>>;
  setReloadPage: Dispatch<SetStateAction<boolean>>;
  artworksData: ArtworkType[] | null;
  collectionId: string;
};

export const ChooseArtworksModalContent = ({
  setOpenChooseArtworksModal,
  setReloadPage,
  artworksData,
  collectionId,
}: Props) => {
  const [selectedArtworks, setSelectedArtworks] = useState<[] | ArtworkType[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const { isMobile } = useArtyContext();

  const navigate = useNavigate();

  const handleGoToArtworks = () => {
    navigate('/artworks');
  };

  const handleClickArtwork = (artwork: ArtworkType, isSelected: boolean) => {
    setSelectedArtworks((prevSelectedArtworks) =>
      isSelected
        ? prevSelectedArtworks.filter((selectedArtwork) => selectedArtwork.id !== artwork.id)
        : [...prevSelectedArtworks, artwork],
    );
  };

  const handleCloseModal = () => {
    setOpenChooseArtworksModal(false);
  };

  const handleAddArtworks = async () => {
    try {
      setIsLoading(true);
      await addArtworksToCollection({
        artworks: selectedArtworks.map((artwork) => artwork.id),
        collectionId,
      });
      setReloadPage(true);
      handleCloseModal();
    } catch (error) {
      console.error(error);
      toast.error('Fail');
    }
  };

  return (
    <Box sx={{ flexDirection: 'column', display: 'flex' }}>
      <Box
        sx={{
          borderBottom: `1px solid ${NewColors().borderColor}`,
          flexDirection: 'column',
          padding: '12px',
          display: 'flex',
          width: '100%',
        }}
      >
        <Typography
          sx={{
            fontSize: isMobile ? 16 : 18,
            fontWeight: 600,
          }}
        >
          Add Artworks to Collection
        </Typography>
        <Typography
          sx={{
            fontSize: isMobile ? 12 : 14,
            fontWeight: 400,
          }}
          color={NewColors().textSecondary}
        >
          Select artworks to add
        </Typography>
      </Box>
      {artworksData?.length ? (
        <Box
          sx={{
            gridTemplateColumns: isMobile
              ? 'repeat(auto-fill, minmax(140px, 1fr))'
              : 'repeat(auto-fill, minmax(210px, 1fr))',
            justifyItems: 'center',
            columnGap: '12px',
            flexWrap: 'wrap',
            padding: '12px',
            display: 'grid',
            rowGap: '12px',
            width: '100%',
            gap: '12px',
            ...ScrollBarStylesGenerator('450px', '', '8px'),
          }}
        >
          {artworksData?.map((artwork) => {
            const isSelected = selectedArtworks.some((selectedArtwork) => selectedArtwork.id === artwork.id);
            return (
              <Box
                sx={{
                  '&:hover': {
                    boxShadow: `0px 0px 10px 0px ${NewColors().primary + 50}`,
                    border: `1px solid ${NewColors().primary}`,
                  },
                  border: isSelected ? `1px solid ${NewColors().primary}` : '1px solid transparent',
                  boxShadow: '0px 0px 10px 0px #6b728038',
                  transition: 'border-color 0.3s',
                  flexDirection: 'column',
                  height: 'max-content',
                  borderRadius: '16px',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  display: 'flex',
                  width: '100%',
                }}
                onClick={() => {
                  handleClickArtwork(artwork, isSelected);
                }}
                key={artwork.id}
              >
                <Box
                  sx={{
                    backgroundColor: NewColors().blockBackground,
                    backgroundImage: `url("${artwork.s3Url}")`,
                    height: isMobile ? '100px' : '150px',
                    width: isMobile ? '100%' : '100%',
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'center',
                    backgroundSize: 'contain',
                    position: 'relative',
                  }}
                >
                  {isSelected && (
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
                      <DoneIcon sx={{ color: NewColors().textPrimary }} />
                    </Box>
                  )}
                </Box>
                <Box sx={{ backgroundColor: NewColors().cardBackground, padding: '12px' }}>
                  <Typography
                    sx={{
                      fontWeight: 500,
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
            );
          })}
        </Box>
      ) : (
        <Box
          sx={{
            flexDirection: 'column',
            position: 'relative',
            alignItems: 'center',
            backgroundColor: '',
            paddingY: '24px',
            display: 'flex',
            width: '100%',
          }}
        >
          <ImageSquareIcon color={NewColors().primary} size={32} />
          <Typography
            sx={{
              textAlign: 'center',
              fontWeight: 500,
              fontSize: 16,
              mt: '12px',
            }}
            color="white"
          >
            No Artworks Available
          </Typography>
          <Typography
            sx={{
              textAlign: 'center',
              fontWeight: 400,
              fontSize: 12,
              width: '55%',
            }}
            color={NewColors().textSecondary}
          >
            You need to add artworks to your portfolio before you can track them. Upload your artworks to get
            started with live tracking.
          </Typography>
          <Button onClick={handleGoToArtworks} variant="contained" sx={{ mt: '16px' }} size="small">
            Go to My Artworks
          </Button>
        </Box>
      )}

      <Box
        sx={{
          borderTop: `1px solid ${NewColors().borderColor}`,
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '12px',
          display: 'flex',
          width: '100%',
        }}
      >
        <Typography
          sx={{
            fontSize: isMobile ? 10 : 14,
            fontWeight: 400,
          }}
          color={NewColors().textSecondary}
        >
          {selectedArtworks.length} artwork selected
        </Typography>
        <Box sx={{ display: 'flex', gap: '12px' }}>
          <Button
            onClick={handleCloseModal}
            disabled={isLoading}
            variant="contained"
            color="secondary"
            size="small"
          >
            Close
          </Button>
          <Button
            startIcon={
              isLoading ? <CircularProgress color="inherit" size={18} /> : <AddCircleOutlineOutlinedIcon />
            }
            disabled={selectedArtworks.length === 0 || isLoading}
            onClick={handleAddArtworks}
            variant="contained"
            size="small"
          >
            Add
          </Button>
        </Box>
      </Box>
    </Box>
  );
};
