import { Skeleton, SxProps, Avatar, Theme } from '@mui/material';
import { ReactNode } from 'react';

import { useImagePreload } from '/src/hooks/useImagePreload';
import { NewColors } from '/src/globalStyles/colors';
import { enterSx } from '/src/common/motion';

type Props = {
  children?: ReactNode;
  sx?: SxProps<Theme>;
  size: number;
  src?: string;
};

/**
 * Avatar that shows a circular skeleton while `src` is loading and fades the image in.
 * `children` is the fallback shown when there is no `src` or the image fails to load.
 */
export const LoadingAvatar = ({ children, size, src, sx }: Props) => {
  const { isLoaded } = useImagePreload(src);

  if (src && !isLoaded) {
    return <Skeleton sx={{ flexShrink: 0 }} variant="circular" animation="wave" height={size} width={size} />;
  }

  return (
    <Avatar
      sx={{
        ...(src ? enterSx('fadeIn') : {}),
        bgcolor: NewColors().primary,
        height: size,
        width: size,
        ...sx,
      }}
      src={src}
    >
      {children}
    </Avatar>
  );
};
