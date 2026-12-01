import { SxProps, Theme, Box } from '@mui/material';

import { ARTWORK_IMAGE_CLASS, DURATION, cssEase, EASE } from '/src/common/motion';
import { useImagePreload } from '/src/hooks/useImagePreload';
import { NewColors } from '/src/globalStyles/colors';

type CursorHandlers = {
  onMouseMove?: (event: React.MouseEvent<HTMLElement>) => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
};

type Props = {
  onClick?: React.MouseEventHandler<HTMLDivElement>;
  cursorHandlers?: CursorHandlers;
  children?: React.ReactNode;
  sx?: SxProps<Theme>;
  src?: string;
};

/**
 * Card image container with a smooth load animation.
 * Shows a shimmer placeholder while the image is loading, then fades it in
 * with a subtle zoom effect. Works with remote URLs that have no native `onLoad`.
 * Optional `children` are rendered on top of the image (e.g. overlays/badges).
 */
export const FadeInBackgroundImage = ({ cursorHandlers, children, onClick, src, sx }: Props) => {
  const { isLoaded } = useImagePreload(src);

  return (
    <Box
      sx={{
        backgroundColor: NewColors().blockBackground,
        position: 'relative',
        overflow: 'hidden',
        ...sx,
      }}
      {...cursorHandlers}
      onClick={onClick}
    >
      <Box
        sx={{
          // `contain` keeps the aspect ratio, and the parent's overflow crops any hover zoom.
          transition: `opacity 400ms ease, transform ${DURATION.card * 1.4}s ${cssEase(EASE.out)}`,
          transform: isLoaded ? 'scale(1)' : 'scale(1.03)',
          backgroundImage: `url("${src}")`,
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'center',
          backgroundSize: 'contain',
          opacity: isLoaded ? 1 : 0,
          position: 'absolute',
          inset: 0,
        }}
        className={ARTWORK_IMAGE_CLASS}
      />
      <Box
        sx={{
          '@keyframes fadeInBackgroundImageShimmer': {
            '100%': { transform: 'translateX(100%)' },
            '0%': { transform: 'translateX(-100%)' },
          },
          background: `linear-gradient(90deg, transparent, ${NewColors().mineBackground}66, transparent)`,
          animation: 'fadeInBackgroundImageShimmer 1.5s ease-in-out infinite',
          display: isLoaded ? 'none' : 'block',
          pointerEvents: 'none',
          position: 'absolute',
          inset: 0,
        }}
      />
      {children}
    </Box>
  );
};
