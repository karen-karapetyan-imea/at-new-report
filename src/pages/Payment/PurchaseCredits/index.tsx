import { Typography, Box } from '@mui/material';

import { PaymentOptionsDataType } from '../constants';
import { HighVolumeCredit } from './HighVolumeCredit';
import { CreditPackages } from './CreditPackages';

import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';

type Props = { paymentOptions: null | PaymentOptionsDataType };

export const PurchaseCredits = ({ paymentOptions }: Props) => {
  const { isMobile } = useArtyContext();

  return (
    <Box
      sx={{
        flexDirection: 'column',
        display: 'flex',
      }}
    >
      <Box sx={{ flexDirection: 'column', display: 'flex' }}>
        <Typography
          sx={{
            fontWeight: isMobile ? 600 : 700,
            fontSize: isMobile ? 14 : 18,
          }}
        >
          Purchase Credits
        </Typography>
        <Typography
          sx={{
            fontSize: isMobile ? 10 : 12,
          }}
          color={NewColors().textSecondary}
        >
          Select a package or customize your purchase
        </Typography>
      </Box>
      <Box sx={{ flexDirection: 'column', display: 'flex', mt: '12px' }}>
        <CreditPackages options={paymentOptions?.presets} />
        <HighVolumeCredit largeVolumeData={paymentOptions?.large_volume} />
      </Box>
    </Box>
  );
};
