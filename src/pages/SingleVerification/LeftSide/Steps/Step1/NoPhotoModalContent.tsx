import { CameraIcon, BankIcon, InfoIcon } from '@phosphor-icons/react';
import { Typography, Button, Box } from '@mui/material';

import { NewColors } from '/src/globalStyles/colors';

type Props = {
  setOpenNoPhotoModal: React.Dispatch<React.SetStateAction<boolean>>;
};

export const NoPhotoModalContent = ({ setOpenNoPhotoModal }: Props) => {
  const handleCloseModal = () => {
    setOpenNoPhotoModal(false);
  };

  return (
    <Box sx={{ flexDirection: 'column', display: 'flex', padding: '12px' }}>
      <Typography
        sx={{
          fontSize: 12,
        }}
        color={NewColors().textSecondary}
      >
        Artwork photo
      </Typography>
      <Typography
        sx={{
          fontFamily: 'Libre Caslon Display',
          fontWeight: 400,
          fontSize: 36,
        }}
      >
        No photo to hand?
      </Typography>
      <Typography
        sx={{
          fontSize: 14,
          mt: '12px',
        }}
        color={NewColors().textSecondary}
      >
        You don’t need a newly taken photo, or to still have the artwork. An existing image of this exact work
        is fine.
      </Typography>

      <Box
        sx={{
          display: 'flex',
          width: '100%',
          gap: '8px',
          mt: '24px',
        }}
      >
        <CameraIcon color={NewColors().primary} size={20} />
        <Typography
          sx={{
            width: 'calc(100% - 28px)',
            fontSize: 14,
          }}
          color={NewColors().textSecondary}
        >
          <Typography
            sx={{
              fontWeight: 600,
              fontSize: 14,
            }}
            color={NewColors().textPrimary}
            component={'span'}
          >
            Look in your own archive.
          </Typography>{' '}
          Your phone, studio shots or exhibition photos.
        </Typography>
      </Box>

      <Box
        sx={{
          display: 'flex',
          width: '100%',
          gap: '8px',
          mt: '12px',
        }}
      >
        <BankIcon color={NewColors().primary} size={20} />
        <Typography
          sx={{
            width: 'calc(100% - 28px)',
            fontSize: 14,
          }}
          color={NewColors().textSecondary}
        >
          <Typography
            sx={{
              fontWeight: 600,
              fontSize: 14,
            }}
            color={NewColors().textPrimary}
            component={'span'}
          >
            Ask the people involved in the sale.
          </Typography>{' '}
          The gallery, the buyer or a catalogue may have one. A published image isn’t automatically free to
          reuse, so ask first.
        </Typography>
      </Box>

      <Box
        sx={{
          border: `1px solid ${'#00d3f3' + 30}`,
          backgroundColor: `${'#00d3f3' + 20}`,
          borderRadius: '10px',
          padding: '16px',
          display: 'flex',
          width: '100%',
          gap: '8px',
          mt: '12px',
          mb: '12px',
        }}
      >
        <InfoIcon color={'#00d3f3'} size={16} />
        <Typography
          sx={{
            width: 'calc(100% - 24px)',
            fontSize: 14,
            mt: '-2px',
          }}
          color={NewColors().textSecondary}
        >
          This submission needs an artwork image before it can be sent for review. You can save the details
          now and add the photo later.
        </Typography>
      </Box>
      <Box
        sx={{
          borderTop: `1px solid ${NewColors().borderColor}`,
          justifyContent: 'space-between',
          display: 'flex',
          pt: '12px',
        }}
      >
        <Box></Box>
        <Button onClick={handleCloseModal} variant="contained">
          Back to upload
        </Button>
      </Box>
    </Box>
  );
};
