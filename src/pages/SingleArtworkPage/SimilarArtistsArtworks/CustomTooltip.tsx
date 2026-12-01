import { ChartsTooltipContainer, useItemTooltip } from '@mui/x-charts/ChartsTooltip';
import { Typography, Box } from '@mui/material';

import { NewColors } from '/src/globalStyles/colors';
import { formatNumber } from '/src/utils';

const TooltipContent = () => {
  const tooltipData = useItemTooltip<'scatter'>();

  if (!tooltipData) return null;

  const point = tooltipData.value as any;

  return (
    <Box
      sx={{
        border: `1px solid ${NewColors().borderColor}`,
        background: NewColors().cardBackground,
        flexDirection: 'column',
        borderRadius: '8px',
        display: 'flex',
        width: '260px',
        padding: '8px',
        gap: '6px',
      }}
    >
      <Box
        sx={{
          borderRadius: '4px',
          objectFit: 'cover',
          width: '100%',
          height: 190,
        }}
        src={point.image}
        component="img"
      />

      <Typography
        sx={{
          fontWeight: 600,
          fontSize: 12,
        }}
      >
        {point.title}
      </Typography>

      <Typography
        sx={{
          fontWeight: 500,
          fontSize: 12,
        }}
        color={NewColors().alternativeColor}
      >
        {point.artistName}
      </Typography>

      <Typography
        sx={{
          fontSize: 12,
        }}
        color={NewColors().textSecondary}
      >
        Size: {point.size}
      </Typography>

      <Typography
        sx={{
          fontSize: 12,
        }}
        color={NewColors().textSecondary}
      >
        Match: {point.match}%
      </Typography>

      <Typography
        sx={{
          fontSize: 12,
        }}
        color={NewColors().textSecondary}
      >
        Price: ${formatNumber(point.price)}
      </Typography>
    </Box>
  );
};

export const CustomTooltip = () => (
  <ChartsTooltipContainer trigger="item">
    <TooltipContent />
  </ChartsTooltipContainer>
);
