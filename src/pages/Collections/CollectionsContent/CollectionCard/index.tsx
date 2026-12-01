import { Typography, IconButton, MenuItem, Button, Menu, Box } from '@mui/material';
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import MoreVertOutlinedIcon from '@mui/icons-material/MoreVertOutlined';
import { SetStateAction, MouseEvent, Dispatch, useState } from 'react';
import { NotePencilIcon, TrashIcon } from '@phosphor-icons/react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { format } from 'date-fns';

import { EditCollectionModalContent } from './EditCollectionModalContent';
import { CollectionItemType } from '../../constants';
import { ImagesSection } from './imagesSection';

import { CommonDialog } from '/src/common/components/UI-Components/CommonDialog';
import { CommonModal } from '/src/common/components/UI-Components/CommonModal';
import { useOrganizationContext } from '/src/Contexts/OrganizationContext';
import { AnimatedNumber, cardHoverSx, growXSx } from '/src/common/motion';
import { removeCollection } from '/src/services/collectionsService';
import { BoxShadowStyles, VIEWER } from '/src/constants';
import { NewColors } from '/src/globalStyles/colors';

type Props = {
  setReloadPage: Dispatch<SetStateAction<boolean>>;
  collection: CollectionItemType;
};

export const CollectionCard = ({ setReloadPage, collection }: Props) => {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const [isOpenDeleteDialog, setIsOpenDeleteDialog] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [openEditCollectionModal, setOpenEditCollectionModal] = useState(false);

  const open = Boolean(anchorEl);

  const navigate = useNavigate();
  const { currentWorkspaceUserRole } = useOrganizationContext();

  const handleGoToCollectionPage = () => {
    navigate(`/collections/collection/${collection.id}`);
  };

  const handleOpenMenu = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    setAnchorEl(event.currentTarget);
  };

  const handleCloseMenu = () => {
    setAnchorEl(null);
  };

  const handleDeleteArtwork = async () => {
    setIsLoading(true);
    try {
      await removeCollection(collection.id);
      toast.success('Your collection has been successfully deleted');
      setReloadPage(true);
    } catch (error) {
      toast.error('Fail');
      console.error(error);
    } finally {
      setIsLoading(false);
      handleCloseDeleteDialog();
    }
  };

  const handleOpenDeleteDialog = (event: MouseEvent) => {
    event.stopPropagation();
    handleCloseMenu();
    setIsOpenDeleteDialog(true);
  };

  const handleCloseDeleteDialog = () => {
    setIsOpenDeleteDialog(false);
  };

  const handleOpenEditModal = (event: MouseEvent) => {
    event.stopPropagation();
    handleCloseMenu();
    setOpenEditCollectionModal(true);
  };

  return (
    <Box
      sx={{
        ...BoxShadowStyles,
        ...cardHoverSx(),
        backgroundColor: NewColors().cardBackground,
        flexDirection: 'column',
        overflow: 'hidden',
        display: 'flex',
        height: '100%',
      }}
    >
      <Box onClick={handleGoToCollectionPage} sx={{ cursor: 'pointer' }}>
        <ImagesSection collection={collection} />
      </Box>
      <Box sx={{ flexDirection: 'column', padding: '12px', display: 'flex' }}>
        <Box sx={{ justifyContent: 'space-between', alignItems: 'center', display: 'flex' }}>
          <Typography
            sx={{
              fontWeight: 600,
              fontSize: 16,
            }}
          >
            {collection.name}
          </Typography>
          <Box>
            <IconButton
              sx={{
                '&:hover': {
                  backgroundColor: NewColors().blockBackground,
                  color: NewColors().primary,
                },
                transition: 'color 0.3s, background-color 0.3s',
                color: NewColors().textSecondary,
              }}
              onClick={handleOpenMenu}
              size="small"
            >
              <MoreVertOutlinedIcon sx={{ color: 'inherit', height: '20px', width: '20px' }} />
            </IconButton>
            <Menu onClose={handleCloseMenu} anchorEl={anchorEl} open={open}>
              <MenuItem
                sx={{ alignItems: 'center', display: 'flex', gap: '6px' }}
                disabled={currentWorkspaceUserRole === VIEWER}
                onClick={handleOpenEditModal}
              >
                <NotePencilIcon color={NewColors().alternativeColor} size={14} />
                <Typography
                  sx={{
                    fontWeight: 400,
                    fontSize: 12,
                  }}
                  color={NewColors().alternativeColor}
                >
                  Edit Collection
                </Typography>
              </MenuItem>

              <MenuItem
                sx={{ alignItems: 'center', display: 'flex', gap: '6px' }}
                disabled={currentWorkspaceUserRole === VIEWER}
                onClick={handleOpenDeleteDialog}
              >
                <TrashIcon color={NewColors().invalid} size={14} />
                <Typography
                  sx={{
                    fontWeight: 400,
                    fontSize: 12,
                  }}
                  color={NewColors().invalid}
                >
                  Delete Collection
                </Typography>
              </MenuItem>
            </Menu>
          </Box>
        </Box>

        <Box sx={{ height: '42px' }}>
          <Typography
            sx={{
              WebkitBoxOrient: 'vertical',
              textOverflow: 'ellipsis',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              overflow: 'hidden',
              fontWeight: 400,
              fontSize: 10,
            }}
            color={NewColors().textSecondary}
          >
            {collection.description}
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', width: '100%', mb: '12px' }}>
          <Box sx={{ flexDirection: 'column', display: 'flex', width: '33%' }}>
            <Typography
              sx={{
                fontWeight: 400,
                fontSize: 12,
              }}
            >
              Artworks
            </Typography>
            <Typography
              sx={{
                fontWeight: 600,
                fontSize: 16,
              }}
            >
              {collection.artworksCount}
            </Typography>
          </Box>

          <Box sx={{ flexDirection: 'column', display: 'flex', width: '33%' }}>
            {collection.value && (
              <>
                <Typography
                  sx={{
                    fontWeight: 400,
                    fontSize: 12,
                  }}
                >
                  Value
                </Typography>
                <Typography
                  sx={{
                    fontWeight: 600,
                    fontSize: 16,
                  }}
                  color={NewColors().alternativeColor}
                >
                  $<AnimatedNumber value={Number(collection.value)} />
                </Typography>
              </>
            )}
          </Box>

          <Box sx={{ flexDirection: 'column', display: 'flex', width: '33%' }} />
        </Box>
        <Box
          sx={{
            justifyContent: 'space-between',
            alignItems: 'center',
            display: 'flex',
            width: '100%',
            mb: '8px',
          }}
        >
          <Box sx={{ alignItems: 'center', display: 'flex', gap: '4px' }}>
            <Typography
              sx={{
                fontWeight: 400,
                fontSize: 12,
              }}
            >
              Evaluated:
            </Typography>
            <Typography
              sx={{
                fontWeight: 600,
                fontSize: 12,
              }}
              color={NewColors().alternativeColor}
            >
              {collection.evaluatedCount}
            </Typography>
          </Box>

          <Box sx={{ alignItems: 'center', display: 'flex', gap: '4px' }}>
            <Typography
              sx={{
                fontWeight: 400,
                fontSize: 12,
              }}
            >
              Not Evaluated:
            </Typography>
            <Typography
              sx={{
                fontWeight: 600,
                fontSize: 12,
              }}
              color={NewColors().invalid}
            >
              {collection.notEvaluatedCount}
            </Typography>
          </Box>
        </Box>

        <Box
          sx={{
            backgroundColor: NewColors().primary + 20,
            position: 'relative',
            borderRadius: '4px',
            width: '100%',
            height: '6px',
            mb: '8px',
          }}
        >
          <Box
            sx={{
              width: `calc(100% / ${collection.notEvaluatedCount + collection.evaluatedCount} * ${collection.evaluatedCount})`,
              ...growXSx(),
              backgroundColor: NewColors().primary,
              position: 'absolute',
              borderRadius: '4px',
              height: '6px',
            }}
          />
        </Box>
        <Box sx={{}}>
          <Typography
            sx={{
              fontWeight: 400,
              fontSize: 12,
            }}
          >
            Created {format(new Date(collection.createdAt), 'MMM dd, yyyy')}
          </Typography>
        </Box>
      </Box>

      <Box
        sx={{
          padding: '0 12px 12px 12px',
          justifyContent: 'center',
          display: 'flex',
        }}
      >
        <Button onClick={handleGoToCollectionPage} variant="contained" color="primary" fullWidth>
          View Details
        </Button>
      </Box>

      <CommonDialog
        dialogContent={
          <Box sx={{ fontSize: '14px' }}>Are you sure you want to delete {collection.name} collection?</Box>
        }
        confirmIcon={<DeleteOutlineOutlinedIcon />}
        handleCloseDialog={handleCloseDeleteDialog}
        confirmAction={handleDeleteArtwork}
        isOpenDialog={isOpenDeleteDialog}
        dialogTitle="Delete Collection"
        isLoading={isLoading}
        buttonColor="error"
        confirmText="Yes"
        cancelText="No"
      />
      <CommonModal
        modalContent={
          <EditCollectionModalContent
            setOpenEditCollectionModal={setOpenEditCollectionModal}
            setReloadPage={setReloadPage}
            collection={collection}
          />
        }
        setOpenModal={setOpenEditCollectionModal}
        open={openEditCollectionModal}
        width="670px"
        padding="0"
      />
    </Box>
  );
};
