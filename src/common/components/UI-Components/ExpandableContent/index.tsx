import { ReactNode, useEffect, useRef } from 'react';
import { SxProps, Theme, Box } from '@mui/material';

type Props = {
  collapsedSize: number;
  children: ReactNode;
  sx?: SxProps<Theme>;
  duration?: number;
  open: boolean;
};

export const ExpandableContent = ({ duration = 300, collapsedSize, children, open, sx }: Props) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const target = open ? `${el.scrollHeight}px` : `${collapsedSize}px`;
    const raf = window.requestAnimationFrame(() => {
      el.style.height = target;
    });
    return () => window.cancelAnimationFrame(raf);
  }, [open, collapsedSize]);

  return (
    <Box
      sx={{
        transition: `height ${duration}ms cubic-bezier(0.4, 0, 0.2, 1)`,
        height: collapsedSize,
        overflow: 'hidden',
        ...sx,
      }}
      ref={ref}
    >
      {children}
    </Box>
  );
};
