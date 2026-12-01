import { CircularProgress, Typography, Button, Box } from '@mui/material';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import { SetStateAction, Dispatch, useState } from 'react';
import { useParams } from 'react-router-dom';
import { toast } from 'react-toastify';

import { startValuation } from '/src/services/artworksService';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';

type Props = {
  setIsProcessing: Dispatch<SetStateAction<boolean>>;
  setOpenModal: Dispatch<SetStateAction<boolean>>;
};

export const BasicValuationUnlockModal = ({ setIsProcessing, setOpenModal }: Props) => {
  const [isLoading, setIsLoading] = useState(false);
  const { isMobile } = useArtyContext();

  const { id } = useParams();

  const handleCloseModal = () => {
    if (isLoading) {
      return;
    }
    setOpenModal(false);
  };

  const handleValuate85 = async () => {
    if (isLoading) {
      return;
    }
    setIsLoading(true);
    try {
      await startValuation({ id: id as string, isBasic: true });
      toast.success('Success');
      setIsProcessing(true);
      setOpenModal(false);
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.detail || 'Fail');
      setOpenModal(false);
    }
  };

  return (
    <Box sx={{ flexDirection: 'column', display: 'flex', width: '100%' }}>
      <Typography
        sx={{
          fontSize: isMobile ? 16 : 20,
          fontWeight: 600,
        }}
      >
        Unlock Foundational Valuation Report
      </Typography>
      <Typography
        sx={{
          fontSize: isMobile ? 10 : 12,
          fontWeight: 400,
          mb: '24px',
          mt: '4px',
        }}
        color={NewColors().textSecondary}
      >
        Unlock the foundational valuation report to access key artwork details, artist background, exhibition
        history, and essential market insights.
      </Typography>
      <Box
        sx={{
          ...BoxShadowStyles,
          padding: isMobile ? '8px 12px' : '12px 18px',
          justifyContent: 'space-between',
          alignItems: 'center',
          cursor: 'pointer',
          display: 'flex',
          width: '100%',
          mb: '24px',
        }}
      >
        <Typography
          sx={{
            fontSize: isMobile ? 12 : 16,
            fontWeight: 700,
          }}
          component={'span'}
        >
          Unlock Cost
        </Typography>
        <Typography
          sx={{
            fontSize: isMobile ? 12 : 16,
            fontWeight: 700,
          }}
          color={NewColors().alternativeColor}
          component={'span'}
        >
          85 Credits
        </Typography>
      </Box>
      <Box sx={{ justifyContent: 'flex-end', display: 'flex', gap: '12px' }}>
        <Button onClick={handleCloseModal} variant="contained" color="secondary">
          Cancel
        </Button>

        <Button
          startIcon={isLoading ? <CircularProgress color="inherit" size={16} /> : <LockOutlinedIcon />}
          onClick={handleValuate85}
          variant="contained"
          color="success"
        >
          Unlock For 85 Credits
        </Button>
      </Box>
    </Box>
  );
};
