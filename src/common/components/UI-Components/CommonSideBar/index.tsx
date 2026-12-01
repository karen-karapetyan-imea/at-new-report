import CloseIcon from '@mui/icons-material/Close';
import { ReactNode, useEffect } from 'react';
import Drawer from '@mui/material/Drawer';
import { Box } from '@mui/material';

import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { DURATION } from '/src/common/motion';

const closeIconStyles = {
  '&:hover': {
    backgroundColor: '#6b728038',
    color: NewColors().invalid,
  },
  transition: `color ${DURATION.micro}s, background-color ${DURATION.micro}s`,
  color: NewColors().textSecondary,
  backgroundColor: 'transparent',
  border: `1px solid #6b728038`,
  justifyContent: 'center',
  position: 'absolute',
  alignItems: 'center',
  borderRadius: '8px',
  cursor: 'pointer',
  display: 'flex',
  height: '24px',
  width: '24px',
  right: '6px',
  zIndex: '10',
  padding: 0,
  top: '6px',
};

type Props = {
  sideBarPosition?: 'bottom' | 'left' | 'right' | 'top';
  toggleDrawer: () => void;
  backgroundColor?: string;
  children: ReactNode;
  isOpen: boolean;
  width?: string;
};

export const CommonSideBar = ({
  sideBarPosition = 'right',
  backgroundColor,
  toggleDrawer,
  children,
  isOpen,
  width,
}: Props) => {
  const { isMobile } = useArtyContext();

  useEffect(() => {
    if (!isOpen) {
      return;
    }
    const closeOnEscapePressed = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        toggleDrawer();
      }
    };
    window.addEventListener('keyup', closeOnEscapePressed);
    return () => window.removeEventListener('keyup', closeOnEscapePressed);
  }, [isOpen]);

  return (
    <Drawer
      sx={{
        '& .MuiDrawer-paper': {
          backgroundColor: backgroundColor || NewColors().mineBackground,
          backgroundImage: backgroundColor ? 'none' : '',
          width: width || isMobile ? '340px' : '380px',
        },
        position: 'relative',
        zIndex: '1202',
      }}
      anchor={sideBarPosition}
      open={isOpen}
    >
      <Box
        sx={{
          ...closeIconStyles,
        }}
        onClick={toggleDrawer}
        aria-label="Close"
        component="button"
        type="button"
      >
        <CloseIcon
          sx={{
            fontSize: '16px',
          }}
        />
      </Box>
      <Box
        sx={{
          backgroundColor: NewColors().mineBackground,
          overflow: 'hidden',
          height: '100vh',
          width: '100%',
        }}
      >
        {children}
      </Box>
    </Drawer>
  );
};
