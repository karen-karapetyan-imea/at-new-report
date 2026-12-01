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
  isBasicValuation?: boolean;
};

export const ProValuationUnlockModal = ({ isBasicValuation, setIsProcessing, setOpenModal }: Props) => {
  const [isLoading, setIsLoading] = useState(false);
  const { isMobile } = useArtyContext();

  const { id } = useParams();

  const handleCloseModal = () => {
    if (isLoading) {
      return;
    }
    setOpenModal(false);
  };

  const handleValuate280 = async () => {
    if (isLoading) {
      return;
    }
    setIsLoading(true);
    try {
      await startValuation({ id: id as string, isBasic: false });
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
        Unlock Advanced Market & Predictive Valuation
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
        Unlock the advanced report to access predictive valuation, comparable artworks analysis, market
        signals, and deeper intelligence on the artwork’s market potential.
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
          color={NewColors().primary}
          component={'span'}
        >
          {isBasicValuation ? '285' : '250'} Credits
        </Typography>
      </Box>

      <Box sx={{ justifyContent: 'flex-end', display: 'flex', gap: '12px' }}>
        <Button onClick={handleCloseModal} variant="contained" color="secondary">
          Cancel
        </Button>

        <Button
          startIcon={isLoading ? <CircularProgress color="inherit" size={16} /> : <LockOutlinedIcon />}
          onClick={handleValuate280}
          variant="contained"
        >
          Unlock For {isBasicValuation ? '285' : '250'} Credits
        </Button>
      </Box>
    </Box>
  );
};
