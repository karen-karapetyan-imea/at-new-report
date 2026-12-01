import { InfoIcon } from '@phosphor-icons/react';
import { Typography, Box } from '@mui/material';

import { AddFilePaymentRecord } from './AddFilePaymentRecord';
import { AddFileSaleRecord } from './AddFileSaleRecord';

import { useSingleVerificationContext } from '/src/Contexts/SingleVerificationContext';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { StatmentPhoto } from '/src/assets';

export const AddFileSection = () => {
  const { step3Errors } = useSingleVerificationContext();
  const { isMobile } = useArtyContext();

  return (
    <Box
      sx={{
        borderBottom: `1px solid ${NewColors().borderColor}`,
        flexDirection: 'column',
        display: 'flex',
        width: '100%',
        gap: '12px',
        mt: '24px',
        pb: '24px',
        mb: '24px',
      }}
    >
      <Box sx={{ flexDirection: isMobile ? 'column' : 'row', display: 'flex', width: '100%', gap: '12px' }}>
        <AddFileSaleRecord />
        <AddFilePaymentRecord />
      </Box>
      {step3Errors?.saleRecordOrPaymentRecord && (
        <Box
          sx={{
            alignItems: 'center',
            width: 'max-content',
            display: 'flex',
            mt: '-8px',
            gap: '6px',
          }}
        >
          <InfoIcon color={NewColors().invalid} size={14} />
          <Typography
            sx={{
              fontSize: 12,
            }}
            color={NewColors().invalid}
            component={'span'}
          >
            Add a record of the sale or a record of payment. One of the two is enough to start.
          </Typography>
        </Box>
      )}
      <Box
        sx={{
          backgroundColor: NewColors().cardBackground + 50,
          flexDirection: isMobile ? 'column' : 'row',
          border: `1px solid #6b728038`,
          borderRadius: '16px',
          alignItems: 'center',
          padding: '12px',
          display: 'flex',
          width: '100%',
          gap: '24px',
        }}
      >
        <StatmentPhoto />
        <Box sx={{ width: isMobile ? '100%' : 'calc(100% - 180px)' }}>
          <Typography>Cover up anything that isn’t part of this sale</Typography>
          <Typography
            sx={{
              fontSize: 14,
            }}
            color={NewColors().textSecondary}
          >
            You can hide balances, account numbers and other transactions. Keep the artwork, amount, currency,
            date and names for this sale readable.
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};
