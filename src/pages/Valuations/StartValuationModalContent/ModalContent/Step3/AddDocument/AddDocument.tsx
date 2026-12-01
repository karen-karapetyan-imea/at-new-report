import FileUploadOutlinedIcon from '@mui/icons-material/FileUploadOutlined';
import { Typography, Box } from '@mui/material';
import { v4 as uuidv4 } from 'uuid';

import { useModalContentContext } from '../../ModalContentContext';
import { DocumentItem } from './DocumentItem';

import { DocumentType } from '/src/pages/Artworks/constants';
import { NewColors } from '/src/globalStyles/colors';

export const AddDocument = () => {
  const { setStep3Data, step3Data } = useModalContentContext();

  const handleAddProof = () => {
    if (step3Data.newArtwork?.documents) {
      setStep3Data({
        ...step3Data,
        newArtwork: {
          ...step3Data.newArtwork,
          documents: [
            ...step3Data.newArtwork.documents,
            {
              custom_document_type: '',
              document_type: '',
              id: uuidv4(),
              file: null,
            },
          ],
        },
      });
      return;
    }
    setStep3Data({
      ...step3Data,
      newArtwork: {
        ...step3Data.newArtwork,
        documents: [
          {
            custom_document_type: '',
            document_type: '',
            id: uuidv4(),
            file: null,
          },
        ],
      },
    });
  };

  const handleSelectDocumentType = (id: string, value: string) => {
    const index = step3Data.newArtwork.documents.findIndex((document: DocumentType) => document.id === id);

    setStep3Data({
      ...step3Data,
      newArtwork: {
        ...step3Data.newArtwork,
        documents: [
          ...step3Data.newArtwork.documents.slice(0, index),
          { ...step3Data.newArtwork.documents[index], custom_document_type: '', document_type: value },
          ...step3Data.newArtwork.documents.slice(index + 1),
        ],
      },
    });
  };

  const handleChangeCustomType = (id: string, value: string) => {
    const index = step3Data.newArtwork.documents.findIndex((document: DocumentType) => document.id === id);

    setStep3Data({
      ...step3Data,
      newArtwork: {
        ...step3Data.newArtwork,
        documents: [
          ...step3Data.newArtwork.documents.slice(0, index),
          { ...step3Data.newArtwork.documents[index], custom_document_type: value },
          ...step3Data.newArtwork.documents.slice(index + 1),
        ],
      },
    });
  };

  const handleChangeFile = (id: string, file: File) => {
    // const isDuplicate = documents.findIndex((document: DocumentType) => document.file?.name === file.name);

    // if (isDuplicate !== -1) {
    //   setDuplicateFilesIds([...duplicateFilesIds, id]);
    // }
    // const findDuplicateIndex = duplicateFilesIds.findIndex((item) => item === id);

    // if (isDuplicate === -1 && findDuplicateIndex !== -1) {
    //   setDuplicateFilesIds(duplicateFilesIds.filter((item) => item !== id));
    // }

    const index = step3Data.newArtwork.documents.findIndex((document: DocumentType) => document.id === id);

    setStep3Data({
      ...step3Data,
      newArtwork: {
        ...step3Data.newArtwork,
        documents: [
          ...step3Data.newArtwork.documents.slice(0, index),
          { ...step3Data.newArtwork.documents[index], file: file },
          ...step3Data.newArtwork.documents.slice(index + 1),
        ],
      },
    });
  };

  const handleRemoveDocument = (id: string) => {
    const index = step3Data.newArtwork.documents.findIndex((document: DocumentType) => document.id === id);

    setStep3Data({
      ...step3Data,
      newArtwork: {
        ...step3Data.newArtwork,
        documents: [
          ...step3Data.newArtwork.documents.slice(0, index),
          ...step3Data.newArtwork.documents.slice(index + 1),
        ],
      },
    });
  };

  return (
    <Box
      sx={{
        flexDirection: 'column',
        display: 'flex',
        mt: '12px',
      }}
    >
      <Typography
        sx={{
          fontWeight: 600,
          fontSize: 12,
        }}
        color={NewColors().textSecondary}
      >
        Document Upload
      </Typography>
      <Typography
        sx={{
          fontWeight: 400,
          fontSize: 10,
        }}
        color={NewColors().textSecondary}
      >
        Minimum requirement: Provide at least 1 document
      </Typography>
      {step3Data?.newArtwork?.documents &&
        step3Data?.newArtwork?.documents.map((document: DocumentType) => {
          return (
            <DocumentItem
              handleSelectDocumentType={handleSelectDocumentType}
              handleChangeCustomType={handleChangeCustomType}
              handleRemoveDocument={handleRemoveDocument}
              // duplicateFilesIds={duplicateFilesIds}
              handleChangeFile={handleChangeFile}
              document={document}
              key={document.id}
            />
          );
        })}
      {(step3Data.newArtwork?.documents?.length || 0) < 5 && (
        <Box
          sx={{
            '&:hover': { borderColor: NewColors().primary, color: NewColors().primary },
            border: `2px dashed ${NewColors().textPrimary}`,
            transition: 'border-color 0.3s,color 0.3s',
            color: NewColors().textPrimary,
            justifyContent: 'center',
            alignItems: 'center',
            borderRadius: '10px',
            cursor: 'pointer',
            display: 'flex',
            padding: '16px',
            height: '52px',
            mt: '16px',
            gap: '8px',
          }}
          onClick={handleAddProof}
        >
          <FileUploadOutlinedIcon sx={{ color: 'inherit', fontSize: '22px' }} />
          <Typography
            sx={{
              color: 'inherit',
              fontWeight: 500,
              fontSize: 16,
            }}
          >
            Add Document
          </Typography>
        </Box>
      )}
    </Box>
  );
};
