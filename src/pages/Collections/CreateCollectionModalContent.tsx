import AddCircleOutlineOutlinedIcon from '@mui/icons-material/AddCircleOutlineOutlined';
import { CircularProgress, Typography, TextField, Button, Box } from '@mui/material';
import RemoveOutlinedIcon from '@mui/icons-material/RemoveOutlined';
import { SetStateAction, Dispatch, useState } from 'react';
import AddIcon from '@mui/icons-material/Add';
import { toast } from 'react-toastify';

import { ChooseArtworksModalContent } from './ChooseArtworksModalContent';
import { ArtworksDataType, ArtworkType } from '../Artworks/constants';

import { addArtworksToCollection, createCollection } from '/src/services/collectionsService';
import { CommonModal } from '/src/common/components/UI-Components/CommonModal';
import { useOrganizationContext } from '/src/Contexts/OrganizationContext';
import { getAllArtworks } from '/src/services/artworksService';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { BoxShadowStyles, VIEWER } from '/src/constants';
import { NewColors } from '/src/globalStyles/colors';

type Props = {
  setOpenCreateCollectionModal: Dispatch<SetStateAction<boolean>>;
  setReloadPage: Dispatch<SetStateAction<boolean>>;
};

export const CreateCollectionModalContent = ({ setOpenCreateCollectionModal, setReloadPage }: Props) => {
  const [isLoading, setIsLoading] = useState(false);
  const [collectionName, setCollectionName] = useState('');
  const [description, setDescription] = useState('');
  const [isLoadingArtworks, setIsLoadingArtworks] = useState(false);
  const [artworksData, setArtworksData] = useState<ArtworksDataType | null>(null);
  const [selectedArtworks, setSelectedArtworks] = useState<[] | ArtworkType[]>([]);
  const [openChooseArtworksModal, setOpenChooseArtworksModal] = useState(false);

  const { isMobile } = useArtyContext();
  const { currentWorkspaceUserRole } = useOrganizationContext();

  const handleChangeCollectionName = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setCollectionName(event.target.value);
  };
  const handleChangeDescription = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setDescription(event.target.value);
  };

  const handleCloseModal = () => {
    setOpenCreateCollectionModal(false);
  };

  const handleCreateCollection = async () => {
    try {
      setIsLoading(true);
      const { data } = await createCollection({
        description: description,
        name: collectionName,
      });
      if (selectedArtworks.length > 0) {
        try {
          await addArtworksToCollection({
            artworks: selectedArtworks.map((artwork) => artwork.id),
            collectionId: data.id,
          });
        } catch (error) {
          console.error(error);
          toast.error('Fail');
        }
      }
      handleCloseModal();
      setReloadPage(true);
    } catch (error) {
      console.error(error);
      toast.error('Fail');
    }
  };

  const handleOpenChooseArtworkModal = async () => {
    if (artworksData) {
      setOpenChooseArtworksModal(true);
      return;
    }
    setIsLoadingArtworks(true);
    try {
      const { data } = await getAllArtworks({
        pageSize: 100,
        page: 1,
      });
      setArtworksData(data);
      setOpenChooseArtworksModal(true);
    } catch (error) {
      console.error(error);
      toast.error('Fail');
    } finally {
      setIsLoadingArtworks(false);
    }
  };

  const handleRemoveArtwork = (artworkId: string) => {
    setSelectedArtworks((prevSelectedArtworks) =>
      prevSelectedArtworks.filter((selectedArtwork) => selectedArtwork.id !== artworkId),
    );
  };

  return (
    <>
      <Box sx={{ flexDirection: 'column', display: 'flex' }}>
        <Box
          sx={{
            borderBottom: `1px solid ${NewColors().borderColor}`,
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '12px',
            display: 'flex',
            width: '100%',
          }}
        >
          <Box sx={{ alignItems: 'center', display: 'flex', gap: '8px' }}>
            <Box sx={{ flexDirection: 'column', display: 'flex' }}>
              <Typography
                sx={{
                  fontSize: isMobile ? 16 : 18,
                  fontWeight: 600,
                }}
              >
                Create New Collection
              </Typography>
              <Typography
                sx={{
                  fontWeight: 400,
                  fontSize: 12,
                }}
                color={NewColors().textSecondary}
              >
                Organize your artworks into themed groups
              </Typography>
            </Box>
          </Box>
        </Box>

        <Box sx={{ flexDirection: 'column', padding: '12px', display: 'flex' }}>
          <Typography
            sx={{
              fontSize: isMobile ? 12 : 14,
              fontWeight: 400,
              pb: '4px',
            }}
            color={NewColors().textSecondary}
          >
            Collection Name *
          </Typography>
          <TextField
            sx={{
              width: '100%',
              mb: '24px',
            }}
            placeholder="e.g., Contemporary Favorites, Blue Chip Investments"
            onChange={handleChangeCollectionName}
            value={collectionName}
            autoComplete="off"
            size="small"
          />

          <Typography
            sx={{
              fontSize: isMobile ? 12 : 14,
              fontWeight: 500,
              pb: '4px',
            }}
            color={NewColors().textSecondary}
          >
            Description (Optional)
          </Typography>
          <TextField
            slotProps={{
              htmlInput: { maxLength: 254 },
            }}
            placeholder="e.g., Long-term investment portfolio for estate planning"
            sx={{
              width: '100%',
            }}
            onChange={handleChangeDescription}
            value={description}
            autoComplete="off"
            multiline
            rows={3}
          />
          <Typography
            sx={{
              fontSize: isMobile ? 12 : 14,
              fontWeight: 600,
              mt: '16px',
            }}
          >
            Add Artworks (Optional)
          </Typography>
          <Typography
            sx={{
              fontSize: isMobile ? 10 : 12,
              fontWeight: 400,
              mb: '12px',
            }}
            color={NewColors().textSecondary}
          >
            You can add artworks now or later from the collection detail page
          </Typography>
          <Button
            startIcon={isLoadingArtworks ? <CircularProgress color="inherit" size={18} /> : <AddIcon />}
            onClick={handleOpenChooseArtworkModal}
            disabled={isLoadingArtworks}
            variant="contained"
            size="small"
          >
            Browse Artworks
          </Button>
          <Box
            sx={{
              justifyContent: selectedArtworks.length ? 'flex-start' : 'center',
              ...BoxShadowStyles,
              alignItems: 'center',
              whiteSpace: 'nowrap',
              overflowY: 'hidden',
              overflowX: 'auto',
              padding: '12px',
              display: 'flex',
              gap: '12px',
              mt: '12px',
            }}
          >
            {selectedArtworks.length ? (
              <>
                {selectedArtworks.map((artwork) => {
                  return (
                    <Box
                      sx={{
                        backgroundColor: NewColors().blockBackground,
                        backgroundImage: `url("${artwork.s3Url}")`,
                        backgroundRepeat: 'no-repeat',
                        backgroundPosition: 'center',
                        backgroundSize: 'contain',
                        position: 'relative',
                        borderRadius: '10px',
                        height: '50px',
                        flexShrink: 0,
                        width: '50px',
                      }}
                      key={artwork.id}
                    >
                      <Box
                        sx={{
                          '&:hover': {
                            backgroundColor: NewColors().invalid,
                          },
                          backgroundColor: NewColors().dividerColor,
                          transition: 'background-color 0.3s',
                          transform: 'translate(-50%, -50%)',
                          justifyContent: 'center',
                          alignItems: 'center',
                          position: 'absolute',
                          borderRadius: '50%',
                          cursor: 'pointer',
                          display: 'flex',
                          height: '16px',
                          right: '-16px',
                          width: '16px',
                          top: '0',
                        }}
                        onClick={() => {
                          handleRemoveArtwork(artwork.id);
                        }}
                      >
                        <RemoveOutlinedIcon sx={{ color: NewColors().textPrimary, fontSize: '8px' }} />
                      </Box>
                    </Box>
                  );
                })}
              </>
            ) : (
              <Typography
                sx={{
                  fontWeight: 400,
                  fontSize: 14,
                }}
                color={NewColors().textSecondary}
              >
                No Artwork selected
              </Typography>
            )}
          </Box>
        </Box>

        <Box
          sx={{
            borderTop: `1px solid ${NewColors().borderColor}`,
            justifyContent: 'flex-end',
            alignItems: 'center',
            padding: '12px',
            display: 'flex',
            width: '100%',
            gap: '12px',
          }}
        >
          <Button
            disabled={isLoading || isLoadingArtworks}
            onClick={handleCloseModal}
            variant="contained"
            color="secondary"
            size="small"
          >
            Cancel
          </Button>
          <Button
            startIcon={
              isLoading ? <CircularProgress color="inherit" size={18} /> : <AddCircleOutlineOutlinedIcon />
            }
            disabled={
              isLoading || !collectionName || isLoadingArtworks || currentWorkspaceUserRole === VIEWER
            }
            onClick={handleCreateCollection}
            variant="contained"
            size="small"
          >
            Create Collection
          </Button>
        </Box>
      </Box>
      <CommonModal
        modalContent={
          <ChooseArtworksModalContent
            setOpenChooseArtworksModal={setOpenChooseArtworksModal}
            setSelectedArtworks={setSelectedArtworks}
            selectedArtworks={selectedArtworks}
            artworksData={artworksData}
          />
        }
        setOpenModal={setOpenChooseArtworksModal}
        open={openChooseArtworksModal}
        width="904px"
        padding="0"
      />
    </>
  );
};
