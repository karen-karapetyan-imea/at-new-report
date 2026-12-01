import { SetStateAction, Dispatch, useState } from 'react';
import { Box } from '@mui/material';

import { AddDocument } from './AddDocument/AddDocument';
import { DocumentType } from '../../constants';
import { ModalHeader } from './ModalHeader';
import { ModalFooter } from './ModalFooter';

type Props = {
  setDocuments: Dispatch<SetStateAction<[] | DocumentType[]>>;
  handleCloseDocumentModal: () => Promise<void>;
  handleUploadClick: () => Promise<void>;
  documents: [] | DocumentType[];
  isLoading: boolean;
};

export const AddDocumentModalContent = ({
  handleCloseDocumentModal,
  handleUploadClick,
  setDocuments,
  documents,
  isLoading,
}: Props) => {
  const [duplicateFilesIds, setDuplicateFilesIds] = useState<[] | string[]>([]);

  return (
    <Box sx={{ flexDirection: 'column', display: 'flex' }}>
      <ModalHeader />
      <AddDocument
        setDuplicateFilesIds={setDuplicateFilesIds}
        duplicateFilesIds={duplicateFilesIds}
        setDocuments={setDocuments}
        documents={documents}
      />
      <ModalFooter
        handleCloseDocumentModal={handleCloseDocumentModal}
        handleUploadClick={handleUploadClick}
        duplicateFilesIds={duplicateFilesIds}
        documents={documents}
        isLoading={isLoading}
      />
    </Box>
  );
};
