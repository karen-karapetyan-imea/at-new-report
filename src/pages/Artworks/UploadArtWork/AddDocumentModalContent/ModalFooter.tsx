import { CircularProgress, Button, Box } from '@mui/material';
import { CheckIcon } from '@phosphor-icons/react';

import { getValidItems, DocumentType } from '../../constants';

import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';

type Props = {
  handleCloseDocumentModal: () => Promise<void>;
  handleUploadClick: () => Promise<void>;
  duplicateFilesIds: [] | string[];
  documents: [] | DocumentType[];
  isLoading: boolean;
};

export const ModalFooter = ({
  handleCloseDocumentModal,
  handleUploadClick,
  duplicateFilesIds,
  documents,
  isLoading,
}: Props) => {
  const { isMobile } = useArtyContext();

  return (
    <Box
      sx={{
        borderTop: `1px solid ${NewColors().borderColor}`,
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '12px',
        display: 'flex',
      }}
    >
      <Button
        sx={{ height: isMobile ? '32px' : '' }}
        onClick={handleCloseDocumentModal}
        disabled={isLoading}
        variant="contained"
        color="secondary"
        size="small"
      >
        Cancel
      </Button>
      <Button
        disabled={getValidItems(documents).length < 1 || isLoading || !!duplicateFilesIds.length}
        endIcon={isLoading ? <CircularProgress color="inherit" size={18} /> : <CheckIcon />}
        sx={{ height: isMobile ? '32px' : '' }}
        onClick={handleUploadClick}
        variant="contained"
        size="small"
      >
        Submit
      </Button>
    </Box>
  );
};
