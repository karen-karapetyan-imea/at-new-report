import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import { Typography, IconButton, Tooltip, Button, Box } from '@mui/material';
import { CalendarBlankIcon, CaretLeftIcon } from '@phosphor-icons/react';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import { SetStateAction, Dispatch, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { format } from 'date-fns';

import { EditCollectionModalContent } from './EditCollectionModalContent';
import { CollectionItemType } from '../Collections/constants';

import { CommonDialog } from '/src/common/components/UI-Components/CommonDialog';
import { CommonModal } from '/src/common/components/UI-Components/CommonModal';
import { useOrganizationContext } from '/src/Contexts/OrganizationContext';
import { removeCollection } from '/src/services/collectionsService';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { VIEWER } from '/src/constants';

type Props = {
  setSingleCollection: Dispatch<SetStateAction<CollectionItemType | null>>;
  singleCollection: CollectionItemType | null;
};

export const Header = ({ setSingleCollection, singleCollection }: Props) => {
  const [openEditCollectionModal, setOpenEditCollectionModal] = useState(false);
  const [isOpenDeleteDialog, setIsOpenDeleteDialog] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const { isMobile } = useArtyContext();
  const { currentWorkspaceUserRole } = useOrganizationContext();

  const navigate = useNavigate();

  const handleGoToCollections = () => {
    navigate('/collections');
  };

  const handleOpenEditModal = () => {
    setOpenEditCollectionModal(true);
  };

  const handleOpenDeleteDialog = () => {
    setIsOpenDeleteDialog(true);
  };

  const handleCloseDeleteDialog = () => {
    setIsOpenDeleteDialog(false);
  };

  const handleDeleteArtwork = async () => {
    setIsLoading(true);
    try {
      await removeCollection(singleCollection?.id as string);
      toast.success('Your collection has been successfully deleted');
      setIsLoading(false);
      handleCloseDeleteDialog();
      handleGoToCollections();
    } catch (error) {
      toast.error('Fail');
      console.error(error);
    } finally {
      setIsLoading(false);
      handleCloseDeleteDialog();
    }
  };

  return (
    <Box
      sx={{
        padding: isMobile ? '12px 12px 0 12px' : '12px',
        flexDirection: 'column',
        display: 'flex',
      }}
    >
      <Box
        sx={{
          flexDirection: isMobile ? 'column' : 'row',
          alignItems: isMobile ? '' : 'center',
          justifyContent: 'space-between',
          display: 'flex',
          width: '100%',
        }}
      >
        <Box sx={{ alignItems: 'center', display: 'flex', gap: '8px' }}>
          <IconButton
            sx={{
              color: NewColors().textSecondary,
            }}
            onClick={handleGoToCollections}
            size="small"
          >
            <CaretLeftIcon size={22} />
          </IconButton>
          <Box sx={{ flexDirection: 'column', display: 'flex' }}>
            <Box sx={{ alignItems: 'center', display: 'flex', gap: '24px' }}>
              <Typography
                sx={{
                  fontWeight: isMobile ? 600 : 700,
                  fontSize: isMobile ? 16 : 20,
                }}
              >
                {singleCollection?.name}
              </Typography>
              <Box sx={{ display: isMobile ? 'none' : 'flex', alignItems: 'center', gap: '8px' }}>
                <CalendarBlankIcon color={NewColors().textSecondary} />
                <Typography
                  sx={{
                    fontWeight: 400,
                    fontSize: 10,
                  }}
                  color={NewColors().textSecondary}
                >
                  Created {format(new Date(singleCollection?.createdAt as string), 'MMMM dd, yyyy hh:mm aa')}
                </Typography>
              </Box>
            </Box>

            <Tooltip title={singleCollection?.description || ''} placement="bottom-start">
              <Typography
                sx={{
                  maxWidth: isMobile ? '300px' : '600px',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  fontWeight: 400,
                  fontSize: 12,
                }}
                color={NewColors().textSecondary}
              >
                {singleCollection?.description || ''}
              </Typography>
            </Tooltip>
          </Box>
        </Box>

        <Box
          sx={{
            justifyContent: isMobile ? 'flex-end' : '',
            mt: isMobile ? '6px' : '',
            alignItems: 'center',
            display: 'flex',
            gap: '12px',
          }}
        >
          <Button
            disabled={currentWorkspaceUserRole === VIEWER}
            startIcon={<EditOutlinedIcon />}
            onClick={handleOpenEditModal}
            variant="contained"
            color="secondary"
            size="small"
          >
            Edit
          </Button>
          <Button
            disabled={currentWorkspaceUserRole === VIEWER}
            startIcon={<DeleteOutlineOutlinedIcon />}
            onClick={handleOpenDeleteDialog}
            variant="contained"
            color="error"
            size="small"
          >
            Delete
          </Button>
        </Box>
      </Box>

      <CommonModal
        modalContent={
          <EditCollectionModalContent
            setOpenEditCollectionModal={setOpenEditCollectionModal}
            setSingleCollection={setSingleCollection}
            collection={singleCollection!}
          />
        }
        setOpenModal={setOpenEditCollectionModal}
        open={openEditCollectionModal}
        width="670px"
        padding="0"
      />
      <CommonDialog
        dialogContent={<Box>Are you sure you want to delete {singleCollection?.name} collection?</Box>}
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
    </Box>
  );
};
