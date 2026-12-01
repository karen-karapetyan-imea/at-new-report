import { Typography, Box } from '@mui/material';

import type { Sale } from './types';

import { NewColors } from '/src/globalStyles/colors';
import { formatNumber } from '/src/utils';

const cardSx = () => ({
  boxShadow: '0px 0px 10px 0px #6b728038',
  background: NewColors().cardBackground,
  border: '1px solid #6b728038',
  pointerEvents: 'none',
  borderRadius: '16px',
  overflow: 'hidden',
});

const Row = ({ valueColor, label, value }: { value?: null | string; valueColor?: string; label: string }) => (
  <Box
    sx={{ justifyContent: 'space-between', padding: '4px 0', fontSize: '10px', display: 'flex', gap: '12px' }}
  >
    <Box sx={{ color: NewColors().textSecondary, fontWeight: 500 }} component="span">
      {label}
    </Box>
    <Box
      sx={{
        color: valueColor ?? NewColors().textPrimary,
        fontWeight: valueColor ? 700 : 500,
        textAlign: 'right',
      }}
      component="span"
    >
      {value || '-'}
    </Box>
  </Box>
);

export const SaleTooltip = ({ color, sale }: { color: string; sale: Sale }) => (
  <Box sx={{ ...cardSx(), width: '300px' }}>
    <Box sx={{ position: 'relative' }}>
      <Box
        sx={{ objectFit: 'contain', display: 'block', height: '140px', width: '100%' }}
        src={sale.image}
        alt={sale.name}
        component="img"
      />
      {sale.source && (
        <Box
          sx={{
            borderRadius: '10px',
            position: 'absolute',
            padding: '2px 8px',
            background: color,
            fontSize: '10px',
            fontWeight: 500,
            color: 'white',
            right: '6px',
            top: '6px',
          }}
          component="span"
        >
          {sale.source}
        </Box>
      )}
    </Box>
    <Box sx={{ padding: '12px' }}>
      <Typography
        sx={{
          fontWeight: 500,
          fontSize: 16,
        }}
        color={NewColors().alternativeColor}
      >
        {sale.name}
      </Typography>
      <Typography
        sx={{
          fontWeight: 400,
          fontSize: 12,
        }}
        color={NewColors().textSecondary}
      >
        {sale.artist}
      </Typography>
      <Box sx={{ mt: '8px' }}>
        <Row value={`$${formatNumber(sale.price)}`} valueColor={color} label="Price" />
        <Row value={sale.medium} label="Medium" />
        <Row value={sale.size} label="Size" />
        <Row value={sale.source} label="Source" />
      </Box>
    </Box>
  </Box>
);

export const PredictionTooltip = ({
  color,
  label,
  value,
  year,
}: {
  value: number;
  color: string;
  label: string;
  year: string;
}) => (
  <Box sx={{ ...cardSx(), padding: '12px' }}>
    <Box sx={{ fontSize: '10px', color }}>
      {year} · {label}
    </Box>
    <Box sx={{ fontSize: '16px', fontWeight: 600, color }}>${formatNumber(value)}</Box>
  </Box>
);
