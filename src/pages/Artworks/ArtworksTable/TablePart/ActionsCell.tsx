import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import { IconButton, Typography, MenuItem, Menu, Box } from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { TrashIcon } from '@phosphor-icons/react';
import { MouseEvent, useState } from 'react';
import { toast } from 'react-toastify';

import { ArtworkType } from '../../constants';

import { CommonDialog } from '/src/common/components/UI-Components/CommonDialog';
import { deleteArtwork } from '/src/services/artworksService';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';

type Props = {
  artwork: ArtworkType;
};

export const ActionsCell = ({ artwork }: Props) => {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const [isOpenDeleteDialog, setIsOpenDeleteDialog] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const { setArtworksData, artworksData } = useArtyContext();

  const open = Boolean(anchorEl);

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleDeleteArtwork = async () => {
    setIsLoading(true);
    try {
      await deleteArtwork(artwork.id);
      toast.success('Your artwork has been successfully deleted');
      setArtworksData({
        ...artworksData,
        // @ts-ignore
        items: artworksData?.items.filter((item: ArtworkType) => {
          return item.id !== artwork.id;
        }),
      });
    } catch (error) {
      toast.error('Fail');
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleOpenDeleteDialog = () => {
    setIsOpenDeleteDialog(true);
  };

  const handleCloseDeleteDialog = () => {
    setIsOpenDeleteDialog(false);
  };

  return (
    <Box
      sx={{
        borderBottom: `1px solid ${NewColors().borderColor}`,
        justifyContent: 'center',
        alignItems: 'center',
        display: 'flex',
        width: '100%',
      }}
    >
      <IconButton
        sx={{
          '&:hover': {
            backgroundColor: NewColors().borderColor + 50,
            color: NewColors().primary,
          },
        }}
        onClick={handleClick}
        size="small"
      >
        <MoreVertIcon sx={{ height: '24px', width: '24px' }} />
      </IconButton>
      <Menu
        slotProps={{
          list: {
            'aria-labelledby': 'basic-button',
          },
        }}
        onClose={handleClose}
        anchorEl={anchorEl}
        id="basic-menu"
        open={open}
      >
        <Box>
          <MenuItem
            sx={{ alignItems: 'center', display: 'flex', gap: '6px' }}
            onClick={handleOpenDeleteDialog}
          >
            <TrashIcon color={NewColors().invalid} size={16} />
            <Typography
              sx={{
                fontWeight: 400,
                fontSize: 14,
              }}
              color={NewColors().invalid}
            >
              Delete Artwork
            </Typography>
          </MenuItem>
        </Box>
      </Menu>
      <CommonDialog
        dialogContent={<Box>Are you sure you want to delete {artwork.title} artwork?</Box>}
        confirmIcon={<DeleteOutlineOutlinedIcon />}
        handleCloseDialog={handleCloseDeleteDialog}
        confirmAction={handleDeleteArtwork}
        isOpenDialog={isOpenDeleteDialog}
        isLoading={isLoading}
        buttonColor="error"
        confirmText="Yes"
        cancelText="No"
      />
    </Box>
  );
};
