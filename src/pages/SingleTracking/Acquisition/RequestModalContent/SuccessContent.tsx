import { CalendarBlankIcon, CheckCircleIcon } from '@phosphor-icons/react';
import { Typography, Button, Box } from '@mui/material';
import { SetStateAction, Dispatch } from 'react';

import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { celebrateSx } from '/src/common/motion';
import { BoxShadowStyles } from '/src/constants';

type Props = {
  setOpenModal: Dispatch<SetStateAction<boolean>>;
  isMarketplaceListing: boolean;
};

export const SuccessContent = ({ isMarketplaceListing, setOpenModal }: Props) => {
  const { isMobile } = useArtyContext();

  const handleCloseModal = () => {
    setOpenModal(false);
  };

  const handleOpenCalendar = () => {
    window.open(
      'https://calendly.com/artytraders/explore-art-investment-opportunities',
      '_blank',
      'noreferrer',
    );
    handleCloseModal();
  };

  return (
    <>
      <Box
        sx={{
          ...BoxShadowStyles,
          backgroundColor: NewColors().cardBackground,
          flexDirection: 'column',
          alignItems: 'center',
          padding: '12px',
          display: 'flex',
          width: '100%',
          mt: '16px',
        }}
      >
        <Box sx={{ ...celebrateSx(NewColors().alternativeColor), borderRadius: '50%', display: 'flex' }}>
          <CheckCircleIcon color={NewColors().alternativeColor} size={isMobile ? 32 : 42} />
        </Box>
        <Typography
          sx={{
            fontSize: isMobile ? 20 : 28,
            fontWeight: 600,
            mt: '12px',
          }}
        >
          {isMarketplaceListing ? 'Thank You!' : 'Order Placed!'}
        </Typography>
        <Typography
          sx={{
            fontSize: isMobile ? 14 : 16,
            textAlign: 'center',
            fontWeight: 500,
            width: '80%',
          }}
          color={NewColors().textSecondary}
        >
          {isMarketplaceListing
            ? 'Our team will reach out to you as soon as possible with more details about acquiring this artwork.'
            : 'Our team will reach out to you as soon as there’s interest from buyers.'}
        </Typography>
      </Box>

      <Box
        sx={{
          ...BoxShadowStyles,
          backgroundColor: NewColors().cardBackground,
          flexDirection: 'column',
          alignItems: 'center',
          padding: '12px',
          display: 'flex',
          width: '100%',
          mt: '12px',
          gap: '8px',
        }}
      >
        <Typography
          sx={{
            fontSize: isMobile ? 16 : 18,
            fontWeight: 600,
          }}
        >
          Want to talk now?
        </Typography>
        <Typography
          sx={{
            fontSize: isMobile ? 12 : 14,
            textAlign: 'center',
            fontWeight: 500,
            width: '80%',
          }}
          color={NewColors().textSecondary}
        >
          Schedule a call with our team to discuss this purchase
        </Typography>
        <Button
          startIcon={<CalendarBlankIcon weight="bold" size={16} />}
          onClick={handleOpenCalendar}
          variant="contained"
          sx={{ mt: '16px' }}
          color="success"
          size="small"
        >
          Schedule a Call
        </Button>
      </Box>

      <Button
        onClick={handleCloseModal}
        variant="contained"
        sx={{ mt: '16px' }}
        color="secondary"
        size="large"
        fullWidth
      >
        Close
      </Button>
    </>
  );
};
