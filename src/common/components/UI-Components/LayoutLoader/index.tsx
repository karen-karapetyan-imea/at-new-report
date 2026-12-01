import { Typography, Box } from '@mui/material';

import { NewColors } from '/src/globalStyles/colors';
import { enterSx } from '/src/common/motion';

export const LayoutLoader = ({
  backgroundColor,
  borderRadius,
  loaderColor,
  height,
}: {
  backgroundColor?: string;
  borderRadius?: string;
  loaderColor?: string;
  height?: string;
}) => {
  const colors = NewColors();
  const primary = loaderColor || colors.primary;
  const alt = colors.alternativeColor;
  const bg = backgroundColor || colors.mineBackground;

  const ring = (size: number, duration: string, color: string, reverse?: boolean) => (
    <Box
      sx={{
        animation: `${reverse ? 'arty-loader-rotate-reverse' : 'arty-loader-rotate'} ${duration} linear infinite`,
        border: `2px solid transparent`,
        borderTopColor: color,
        position: 'absolute',
        borderRadius: '50%',
        height: size,
        width: size,
      }}
    />
  );

  return (
    <Box
      sx={{
        // The delay keeps fast responses from flashing a spinner.
        ...enterSx('fadeIn', { delay: 0.12 }),
        height: `calc(100vh - ${height || '48px'})`,
        borderRadius: borderRadius || 0,
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
        backgroundColor: bg,
        display: 'flex',
      }}
    >
      {/* Outer ring */}
      {ring(70, '2.6s', primary)}

      {/* Middle counter-rotating ring */}
      {ring(50, '3.4s', alt, true)}

      {/* Central letter A */}
      <Typography
        sx={{
          background: `linear-gradient(90deg, ${primary} 0%, ${alt} 100%)`,
          animation: 'arty-loader-pulse 2s ease-in-out infinite',
          WebkitTextFillColor: 'transparent',
          fontFamily: 'Inter, sans-serif',
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
          position: 'absolute',
          fontSize: '38px',
          fontWeight: 800,
          height: '64px',
          zIndex: 1,
        }}
      >
        A
      </Typography>
    </Box>
  );
};
