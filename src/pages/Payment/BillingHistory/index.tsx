import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import { Typography, Box } from '@mui/material';

import { PaymentHistoryTable } from './PaymentHistoryTable';
import { BillingHistoryType } from '../constants';

import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';

type Props = { billingHistory: BillingHistoryType[] | null };

export const BillingHistory = ({ billingHistory }: Props) => {
  const { isMobile } = useArtyContext();

  return (
    <Box
      sx={{
        flexDirection: 'column',
        display: 'flex',
        width: '100%',
      }}
    >
      <Box sx={{ width: 'calc(100% - 24px)', flexDirection: 'column', display: 'flex' }}>
        <Typography
          sx={{
            fontWeight: isMobile ? 600 : 700,
            fontSize: isMobile ? 14 : 18,
          }}
        >
          Billing History
        </Typography>
        <Typography
          sx={{
            fontSize: isMobile ? 10 : 12,
          }}
          color={NewColors().textSecondary}
        >
          Payment Records & Invoice
        </Typography>
      </Box>

      {billingHistory?.length ? (
        <PaymentHistoryTable billingHistory={billingHistory} />
      ) : (
        <Box
          sx={{
            backgroundColor: NewColors().cardBackground,
            alignItems: 'center',
            display: 'flex',
            padding: '12px',
            width: '100%',
            gap: '8px',
            mt: '12px',
            ...BoxShadowStyles,
          }}
        >
          <InfoOutlinedIcon sx={{ height: isMobile ? '16px' : '20px', width: isMobile ? '16px' : '20px' }} />
          <Typography
            sx={{
              fontSize: 16,
            }}
          >
            No Payment History
          </Typography>
        </Box>
      )}
    </Box>
  );
};
