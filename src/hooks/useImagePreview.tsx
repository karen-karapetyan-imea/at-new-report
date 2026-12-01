import { IconButton, Dialog, Box } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { useState } from 'react';

import { DURATION, enterSx } from '../common/motion';
import { NewColors } from '../globalStyles/colors';

export const useImagePreview = () => {
  const [open, setOpen] = useState(false);
  const [imageUrl, setImageUrl] = useState('');
  const [title, setTitle] = useState('');

  const closeIconStyles = {
    '&:hover': {
      border: `1px solid ${NewColors().invalid + 30}`,
      backgroundColor: NewColors().invalid + 30,
    },
    transition: 'color 0.3s, background-color 0.3s',
    border: `1px solid #6b728038`,
    color: NewColors().invalid,
    justifyContent: 'center',
    position: 'absolute',
    alignItems: 'center',
    borderRadius: '8px',
    cursor: 'pointer',
    display: 'flex',
    height: '24px',
    width: '24px',
    right: '12px',
    zIndex: '10',
    top: '12px',
  };

  const openImage = (url: string, imageTitle?: string) => {
    setImageUrl(url);
    setTitle(imageTitle || '');
    setOpen(true);
  };

  const closeImage = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    setOpen(false);
  };

  const ImagePreviewDialog = (
    <Dialog
      slotProps={{
        paper: {
          sx: {
            ...enterSx('scaleIn', { duration: DURATION.modal }),
            backgroundColor: 'transparent',
            borderRadius: '12px',
            boxShadow: 'none',
          },
        },
      }}
      onClose={closeImage}
      maxWidth={false}
      open={open}
    >
      <Box sx={{ position: 'relative', maxHeight: '75vh', maxWidth: '75vw' }}>
        <Box
          sx={{
            objectFit: 'contain',
            borderRadius: '12px',
            maxHeight: '75vh',
            maxWidth: '75vw',
            display: 'block',
          }}
          component="img"
          src={imageUrl}
          alt={title}
        ></Box>
        <IconButton sx={closeIconStyles} onClick={closeImage}>
          <CloseIcon
            sx={{
              fontSize: '16px',
            }}
          />
        </IconButton>
      </Box>
    </Dialog>
  );

  return {
    ImagePreviewDialog,
    closeImage,
    openImage,
  };
};
