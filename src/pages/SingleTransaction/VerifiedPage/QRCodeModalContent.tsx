import { ArrowUpRightIcon, InfoIcon } from '@phosphor-icons/react';
import { Typography, Button, Box } from '@mui/material';

import { FadeInBackgroundImage } from '/src/common/components/UI-Components/FadeInBackgroundImage';
import { AlternativeButtonWithBorderStyles } from '/src/constants';
import { NewColors } from '/src/globalStyles/colors';

type Props = {
  setOpenQRModal: React.Dispatch<React.SetStateAction<boolean>>;
  publicId: string;
  qRCode: string;
};

export const QRCodeModalContent = ({ setOpenQRModal, publicId, qRCode }: Props) => {
  const handleCloseModal = () => {
    setOpenQRModal(false);
  };

  const handleOpenPage = () => {
    window.open(`https://artytraders.com/v/${publicId}`, '_blank', 'noreferrer');
  };

  return (
    <Box sx={{ flexDirection: 'column', display: 'flex', padding: '12px' }}>
      <Typography
        sx={{
          fontSize: 12,
        }}
        color={NewColors().textSecondary}
      >
        Orchard at Dusk
      </Typography>
      <Typography
        sx={{
          fontFamily: 'Libre Caslon Display',
          fontWeight: 400,
          fontSize: 36,
        }}
      >
        QR code
      </Typography>

      <Box sx={{ justifyContent: 'center', display: 'flex', width: '100%' }}>
        <FadeInBackgroundImage
          sx={{
            backgroundColor: 'transparent',
            borderRadius: '10px',
            cursor: 'default',
            height: '220px',
            width: '220px',
          }}
          src={qRCode}
        />
      </Box>

      <Typography
        sx={{
          textAlign: 'center',
          fontSize: 14,
          mt: '12px',
        }}
        color={NewColors().textSecondary}
      >
        artytraders.com/v/{publicId}
      </Typography>

      <Box
        sx={{
          backgroundColor: `${NewColors().borderColor + 80}`,
          border: `1px solid ${NewColors().borderColor}`,
          borderRadius: '10px',
          padding: '16px',
          display: 'flex',
          width: '100%',
          gap: '8px',
          mt: '12px',
          mb: '12px',
        }}
      >
        <InfoIcon color={NewColors().textSecondary} size={16} />
        <Typography
          sx={{
            width: 'calc(100% - 24px)',
            fontSize: 14,
            mt: '-2px',
          }}
          color={NewColors().textSecondary}
        >
          Add the code to an invoice, a label on the back of the work, or a message to the collector.
        </Typography>
      </Box>

      <Button
        sx={{
          ...AlternativeButtonWithBorderStyles(),
          backgroundColor: 'transparent',
          width: 'max-content',
          mb: '12px',
        }}
        startIcon={<ArrowUpRightIcon size={18} />}
        onClick={handleOpenPage}
        variant="contained"
        size="large"
      >
        Open the page people see
      </Button>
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
          Done
        </Button>
      </Box>
    </Box>
  );
};
