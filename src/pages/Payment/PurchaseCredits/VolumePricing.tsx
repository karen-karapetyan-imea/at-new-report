import { Typography, Box } from '@mui/material';

import { TiersType } from '../constants';

import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';

type Props = { tiers: TiersType };

const colors = [NewColors().textSecondary, NewColors().primary, NewColors().alternativeColor];

export const VolumePricing = ({ tiers }: Props) => {
  const { isMobile } = useArtyContext();

  return (
    <Box sx={{ gap: isMobile ? '4px' : '8px', display: 'flex' }}>
      {tiers.map((item, index) => {
        return (
          <Box
            sx={{
              border: `1px solid ${NewColors().borderColor}`,
              flexDirection: 'column',
              borderRadius: '16px',
              padding: '6px 12px',
              display: 'flex',
              gap: '4px',
            }}
            key={item.price_per_credit_cents}
          >
            <Typography
              sx={{
                fontWeight: isMobile ? 300 : 500,
                fontSize: isMobile ? 6 : 10,
              }}
            >
              {item.min_credits} - {item.max_credits}
            </Typography>
            <Typography
              sx={{
                fontWeight: isMobile ? 500 : 700,
                fontSize: isMobile ? 12 : 14,
              }}
              color={colors[index]}
            >
              ${item.price_per_credit_cents / 100}{' '}
              <Typography
                sx={{
                  fontWeight: isMobile ? 300 : 400,
                  fontSize: isMobile ? 6 : 8,
                }}
                component={'span'}
              >
                / per credit
              </Typography>
            </Typography>
          </Box>
        );
      })}
    </Box>
  );
};
