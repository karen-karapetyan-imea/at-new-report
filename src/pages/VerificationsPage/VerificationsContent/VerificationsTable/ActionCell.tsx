import { ArrowRightIcon } from '@phosphor-icons/react';
import { useNavigate } from 'react-router-dom';
import { Button, Box } from '@mui/material';

import { AlternativeButtonWithBorderStyles } from '/src/constants';

type Props = { status: string; id: string };

export const ActionCell = ({ status, id }: Props) => {
  const navigate = useNavigate();

  const handleOpenTransaction = () => {
    navigate(`/verifications/transaction/${id}`);
  };

  const generateContent = (status: string) => {
    switch (status) {
      case 'VERIFIED':
        return (
          <Button
            sx={{ ...AlternativeButtonWithBorderStyles(), fontSize: '12px', height: '28px' }}
            endIcon={<ArrowRightIcon size={18} />}
            onClick={handleOpenTransaction}
            variant="contained"
            size="small"
          >
            Certificate
          </Button>
        );
      case 'PAYMENT_REQUIRED':
        return (
          <Button
            sx={{ fontSize: '12px', height: '28px' }}
            endIcon={<ArrowRightIcon size={18} />}
            onClick={handleOpenTransaction}
            variant="contained"
            size="small"
          >
            Pay
          </Button>
        );
      case 'UNDER_REVIEW':
        return (
          <Button
            sx={{ ...AlternativeButtonWithBorderStyles(), fontSize: '12px', height: '28px' }}
            endIcon={<ArrowRightIcon size={18} />}
            onClick={handleOpenTransaction}
            variant="contained"
            size="small"
          >
            View
          </Button>
        );
      case 'NEEDS_ATTENTION':
        return (
          <Button
            sx={{ fontSize: '12px', height: '28px' }}
            endIcon={<ArrowRightIcon size={18} />}
            onClick={handleOpenTransaction}
            variant="contained"
            size="small"
          >
            Replay
          </Button>
        );
      case 'REJECTED':
        return (
          <Button
            sx={{ ...AlternativeButtonWithBorderStyles(), fontSize: '12px', height: '28px' }}
            endIcon={<ArrowRightIcon size={18} />}
            onClick={handleOpenTransaction}
            variant="contained"
            size="small"
          >
            See why
          </Button>
        );
      case 'DRAFT':
        return (
          <Button
            sx={{ ...AlternativeButtonWithBorderStyles(), fontSize: '12px', height: '28px' }}
            endIcon={<ArrowRightIcon size={18} />}
            // onClick={handleOpenTransaction}
            variant="contained"
            size="small"
            disabled
          >
            Continue
          </Button>
        );
      default:
        return null;
    }
  };

  return (
    <Box
      sx={{
        justifyContent: 'center',
        alignItems: 'center',
        display: 'flex',
        width: '100%',
      }}
    >
      {generateContent(status)}
    </Box>
  );
};
