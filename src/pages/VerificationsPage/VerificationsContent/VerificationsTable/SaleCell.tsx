import { Typography, Box } from '@mui/material';
import { format } from 'date-fns';

import { SingleVerificationType } from '../../constants';

import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { formatNumber } from '/src/utils';

type Props = {
  verification: SingleVerificationType;
};

export const SaleCell = ({ verification }: Props) => {
  const { isMobile } = useArtyContext();

  return (
    <Box sx={{ justifyContent: 'center', flexDirection: 'column', display: 'flex' }}>
      <Typography>
        {verification?.sale?.price
          ? verification?.sale.currency + ' ' + formatNumber(verification?.sale?.price.toFixed(2))
          : '—'}
      </Typography>
      {isMobile ? (
        <>
          <Typography
            sx={{
              fontSize: 12,
            }}
            color={NewColors().textSecondary}
          >
            {!verification?.sale?.saleChannel
              ? 'Sale not added yet'
              : verification?.sale?.saleChannel === 'DIRECT'
                ? `Direct sale`
                : verification?.sale?.saleChannel === 'GALLERY_OR_MARKETPLACE'
                  ? `${verification?.sale?.galleryName}`
                  : ''}
          </Typography>
          <Typography
            sx={{
              fontSize: 12,
            }}
            color={NewColors().textSecondary}
          >
            {format(new Date(verification?.sale?.saleDate), 'dd MMM yyyy')}
          </Typography>
        </>
      ) : (
        <Typography
          sx={{
            fontSize: 12,
          }}
          color={NewColors().textSecondary}
        >
          {!verification?.sale?.saleChannel
            ? 'Sale not added yet'
            : verification?.sale?.saleChannel === 'DIRECT'
              ? `Direct sale · ${format(new Date(verification?.sale?.saleDate), 'dd MMM yyyy')}`
              : verification?.sale?.saleChannel === 'GALLERY_OR_MARKETPLACE'
                ? `${verification?.sale?.galleryName} · ${format(new Date(verification?.sale?.saleDate), 'dd MMM yyyy')}`
                : ''}
        </Typography>
      )}
    </Box>
  );
};
