import AddCircleOutlineOutlinedIcon from '@mui/icons-material/AddCircleOutlineOutlined';
import { CircularProgress, Typography, TextField, Button, Box } from '@mui/material';
import { SetStateAction, Dispatch, useState } from 'react';
import { toast } from 'react-toastify';

import { CollectionItemType } from '../../constants';

import { editCollection } from '/src/services/collectionsService';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';

type Props = {
  setOpenEditCollectionModal: Dispatch<SetStateAction<boolean>>;
  setReloadPage: Dispatch<SetStateAction<boolean>>;
  collection: CollectionItemType;
};

export const EditCollectionModalContent = ({
  setOpenEditCollectionModal,
  setReloadPage,
  collection,
}: Props) => {
  const [isLoading, setIsLoading] = useState(false);
  const [collectionName, setCollectionName] = useState(collection.name || '');
  const [description, setDescription] = useState(collection.description || '');

  const { isMobile } = useArtyContext();

  const handleChangeCollectionName = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setCollectionName(event.target.value);
  };
  const handleChangeDescription = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setDescription(event.target.value);
  };

  const handleCloseModal = () => {
    setOpenEditCollectionModal(false);
  };

  const handleEditCollection = async () => {
    try {
      setIsLoading(true);
      await editCollection({
        collectionId: collection.id,
        description: description,
        name: collectionName,
      });
      handleCloseModal();
      setReloadPage(true);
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
              Edit Collection
            </Typography>
            <Typography
              sx={{
                fontWeight: 400,
                fontSize: 12,
              }}
              color={NewColors().textSecondary}
            >
              Update collection details
            </Typography>
          </Box>
        </Box>
      </Box>
      <Box sx={{ flexDirection: 'column', padding: '12px', display: 'flex' }}>
        <Typography
          sx={{
            fontWeight: 500,
            fontSize: 12,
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
            fontWeight: 500,
            fontSize: 12,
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
      </Box>
      <Box sx={{ padding: '0 12px 12px 12px' }}>
        <Box
          sx={{
            border: `1px solid ${NewColors().primary}`,
            backgroundColor: NewColors().primary + 15,
            borderRadius: '10px',
            padding: '12px',
          }}
        >
          <Typography
            sx={{
              fontSize: isMobile ? 12 : 14,
              fontWeight: 400,
            }}
            color={NewColors().textSecondary}
          >
            💡 To add or remove artworks from this collection, use the collection detail page.
          </Typography>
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
          onClick={handleCloseModal}
          disabled={isLoading}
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
          disabled={isLoading || !collectionName}
          onClick={handleEditCollection}
          variant="contained"
          size="small"
        >
          Save Changes
        </Button>
      </Box>
    </Box>
  );
};
