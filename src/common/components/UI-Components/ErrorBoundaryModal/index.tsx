import { DialogActions, DialogContent, Typography, Dialog } from '@mui/material';
import CachedIcon from '@mui/icons-material/Cached';
import { Button } from '@mui/material';

export const ErrorBoundaryModal = () => {
  return (
    <Dialog
      sx={{ '& .MuiPaper-root': { borderRadius: '16px' }, marginLeft: 0 }}
      fullWidth={true}
      maxWidth="sm"
      open={true}
    >
      <DialogContent sx={{ padding: '12px' }}>
        <Typography>Something went wrong, reload the page, click the "Refresh" button.</Typography>
      </DialogContent>
      <DialogActions sx={{ padding: '12px' }}>
        <Button
          onClick={() => {
            window.location.reload();
          }}
          endIcon={<CachedIcon />}
          variant="contained"
          size="small"
        >
          Refresh
        </Button>
      </DialogActions>
    </Dialog>
  );
};
