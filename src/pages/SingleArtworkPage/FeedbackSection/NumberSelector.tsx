import { Box } from '@mui/material';

import { useSingleArtworkContext } from '/src/Contexts/SingleArtworkContext';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';

const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const getColor = (num: number) => {
  if (num >= 1 && num <= 3) return NewColors().invalid;
  if (num === 4 || num === 5) return NewColors().warning;
  if (num === 6 || num === 7) return NewColors().primary;
  return NewColors().alternativeColor;
};

export const NumberSelector = () => {
  const { setValuationRating, valuationRating } = useSingleArtworkContext();

  const { isMobile } = useArtyContext();

  return (
    <Box
      sx={{
        marginY: isMobile ? '16px' : '24px',
        gap: isMobile ? '8px' : '16px',
        alignItems: 'center',
        display: 'flex',
      }}
    >
      {numbers.map((num) => {
        const color = getColor(num);
        const isActive = valuationRating === num;

        return (
          <Box
            sx={{
              '&::after': {
                background: 'rgba(255,255,255,0.35)',
                transition: 'transform 0.3s',
                borderRadius: 'inherit',
                transform: 'scale(0)',
                position: 'absolute',
                content: '""',
                opacity: 0,
                inset: 0,
              },
              '@keyframes selectPop': {
                '100%': {
                  transform: 'scale(1.12)',
                },
                '50%': {
                  transform: 'scale(1.18)',
                },
                '0%': {
                  transform: 'scale(1)',
                },
              },
              '&:hover': {
                backgroundColor: isActive ? color : '#d6e6ff',
                color: isActive ? '#fff' : '#000000',
                transition: 'transform 0.3s',
                transform: 'scale(1.08)',
              },
              '&:active::after': {
                transform: 'scale(1.6)',
                opacity: 1,
              },
              transition: 'background-color 0.3s cubic-bezier(.4,0,.2,1), color 0.3s cubic-bezier(.4,0,.2,1)',
              boxShadow: isActive ? `0 8px 20px ${color}55` : BoxShadowStyles.boxShadow,
              border: isActive ? `1px solid ${color}` : `1px solid #6b728038`,
              backgroundColor: isActive ? color : NewColors().blockBackground,
              animation: isActive ? 'selectPop .25s ease' : 'none',
              color: isActive ? '#fff' : NewColors().textPrimary,
              transform: isActive ? 'scale(1.12)' : 'scale(1)',
              fontSize: isMobile ? 12 : 18,
              height: isMobile ? 26 : 58,
              width: isMobile ? 26 : 58,
              justifyContent: 'center',
              position: 'relative',
              alignItems: 'center',
              borderRadius: '16px',
              overflow: 'hidden',
              userSelect: 'none',
              cursor: 'pointer',
              display: 'flex',
              fontWeight: 600,
            }}
            onClick={() => setValuationRating(num)}
            key={num}
          >
            {num}
          </Box>
        );
      })}
    </Box>
  );
};
