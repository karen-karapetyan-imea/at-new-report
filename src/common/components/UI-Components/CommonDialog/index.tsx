import { DialogActions, DialogContent, SvgIconProps, DialogTitle, Typography, Dialog } from '@mui/material';
import { ReactElement, ReactNode, useEffect, useState } from 'react';
import { CircularProgress, Button } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

import { prefersReducedMotion, DURATION, cssEase, EASE } from '/src/common/motion';
import { NewColors } from '/src/globalStyles/colors';

interface Props {
  thirdButton?: {
    bgColor: 'error' | 'info' | 'inherit' | 'primary' | 'secondary' | 'success' | 'warning';
    action: () => void;
    text: string;
  };
  buttonColor?: 'error' | 'info' | 'inherit' | 'primary' | 'secondary' | 'success' | 'warning';
  confirmIcon?: null | ReactElement<SvgIconProps>;
  dialogContent?: ReactNode | string;
  dialogTitle?: ReactNode | string;
  handleCloseDialog: () => void;
  dialogActions?: ReactElement;
  confirmAction: () => void;
  backgroundColor?: string;
  isOpenDialog: boolean;
  errorMessage?: string;
  confirmText?: string;
  cancelText?: string;
  isLoading?: boolean;
  disabled?: boolean;
}

const errorMessageStyles = {
  color: NewColors().invalid,
  position: 'absolute',
  fontSize: '10px',
  bottom: '8px',
  left: '8px',
};

export const CommonDialog = ({
  backgroundColor = '',
  confirmIcon = null,
  errorMessage = '',
  handleCloseDialog,
  disabled = false,
  dialogContent,
  confirmAction,
  isOpenDialog,
  dialogTitle,
  buttonColor,
  confirmText,
  thirdButton,
  cancelText,
  isLoading,
}: Props) => {
  const [renderDialog, setRenderDialog] = useState(isOpenDialog);

  useEffect(() => {
    if (isOpenDialog) {
      setRenderDialog(true);
    } else {
      const timer = setTimeout(
        () => setRenderDialog(false),
        prefersReducedMotion() ? 0 : DURATION.exit * 1000,
      );
      return () => clearTimeout(timer);
    }
  }, [isOpenDialog]);

  const animation = isOpenDialog
    ? `arty-dialog-in ${DURATION.modal}s ${cssEase(EASE.back)} forwards`
    : `arty-dialog-out ${DURATION.exit}s ${cssEase(EASE.in)} forwards`;

  return (
    <Dialog
      slotProps={{
        backdrop: {
          transitionDuration: { enter: DURATION.modal * 1000, exit: DURATION.exit * 1000 },
          open: isOpenDialog,
        },
        paper: {
          sx: {
            transformOrigin: 'center center',
            animation,
          },
        },
      }}
      sx={{ '& .MuiPaper-root': { borderRadius: '16px' }, marginLeft: 0 }}
      transitionDuration={{ enter: DURATION.modal * 1000, exit: 0 }}
      open={renderDialog}
      maxWidth="md"
    >
      {dialogTitle && <DialogTitle sx={{ padding: '12px' }}>{dialogTitle}</DialogTitle>}
      <DialogContent sx={{ backgroundColor: backgroundColor, padding: '12px' }}>
        {dialogContent}
      </DialogContent>
      <DialogActions sx={{ backgroundColor: backgroundColor, padding: '12px' }}>
        <Button
          onClick={handleCloseDialog}
          endIcon={<CloseIcon />}
          disabled={isLoading}
          variant="contained"
          color="secondary"
          size="small"
        >
          {cancelText}
        </Button>
        {thirdButton && (
          <Button
            disabled={isLoading || disabled}
            onClick={thirdButton.action}
            color={thirdButton.bgColor}
            variant="contained"
            size="small"
          >
            {thirdButton.text}
          </Button>
        )}
        <Button
          endIcon={isLoading ? <CircularProgress color="inherit" size={20} /> : confirmIcon}
          disabled={isLoading || disabled}
          onClick={confirmAction}
          color={buttonColor}
          variant="contained"
          size="small"
        >
          {confirmText}
        </Button>
      </DialogActions>
      <Typography sx={errorMessageStyles}>{errorMessage}</Typography>
    </Dialog>
  );
};
