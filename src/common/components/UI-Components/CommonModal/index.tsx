import { SetStateAction, ReactNode, useEffect, Dispatch, useState } from 'react';
import CloseIcon from '@mui/icons-material/Close';
import { Modal, Box } from '@mui/material';

import { prefersReducedMotion, DURATION, cssEase, EASE } from '/src/common/motion';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';

type Props = {
  setOpenModal: Dispatch<SetStateAction<boolean>>;
  modalContent: null | ReactNode;
  withOutCloseIcon?: boolean;
  closeOnEscape?: boolean;
  padding?: string;
  height?: string;
  width?: string;
  open: boolean;
};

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
  right: '12px',
  zIndex: '10',
  top: '12px',
  padding: 0,
};

const wrapperStyle = {
  boxShadow: '0px 0px 10px 0px #6b728038',
  transform: 'translate(-50%, -50%)',
  position: 'absolute' as const,
  border: `1px solid #6b728038`,
  bgcolor: 'background.paper',
  borderRadius: '16px',
  minWidth: '250px',
  maxWidth: '90vw',
  height: '90vh',
  left: '50%',
  top: '50%',
};

export const CommonModal = ({
  closeOnEscape = true,
  withOutCloseIcon,
  setOpenModal,
  modalContent,
  padding,
  height,
  width,
  open,
}: Props) => {
  const { isMobile } = useArtyContext();
  const [renderModal, setRenderModal] = useState(open);

  useEffect(() => {
    if (open) {
      setRenderModal(true);
    } else {
      const timer = setTimeout(
        () => setRenderModal(false),
        prefersReducedMotion() ? 0 : DURATION.exit * 1000,
      );
      return () => clearTimeout(timer);
    }
  }, [open]);

  const handleClose = () => {
    setOpenModal(false);
  };

  useEffect(() => {
    if (!closeOnEscape) {
      return;
    }
    const closeOnEscapePressed = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenModal(false);
      }
    };
    window.addEventListener('keyup', closeOnEscapePressed);
    return () => window.removeEventListener('keyup', closeOnEscapePressed);
  }, []);

  const animation = open
    ? `arty-modal-in ${DURATION.modal}s ${cssEase(EASE.back)} forwards`
    : `arty-modal-out ${DURATION.exit}s ${cssEase(EASE.in)} forwards`;

  return (
    <Modal
      slotProps={{
        backdrop: {
          transitionDuration: { enter: DURATION.modal * 1000, exit: DURATION.exit * 1000 },
          open,
        },
      }}
      onClose={() => {
        return;
      }}
      open={renderModal}
    >
      <Box
        sx={{
          ...wrapperStyle,
          '& > div:focus-visible': {
            outline: 'none',
          },
          padding: padding || (isMobile ? '12px' : '16px'),
          height: { xs: 'auto', sm: height },
          width: { xs: '90vw', sm: width },
          overflow: 'hidden',
          outline: 'none',
          animation,
        }}
      >
        {!withOutCloseIcon && (
          <Box
            sx={{
              ...closeIconStyles,
            }}
            onClick={handleClose}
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
        )}
        {modalContent}
      </Box>
    </Modal>
  );
};
