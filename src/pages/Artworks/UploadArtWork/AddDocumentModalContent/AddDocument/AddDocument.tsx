import FileUploadOutlinedIcon from '@mui/icons-material/FileUploadOutlined';
import { SetStateAction, Dispatch } from 'react';
import { Typography, Box } from '@mui/material';
import { v4 as uuidv4 } from 'uuid';

import { DocumentType } from '../../../constants';
import { DocumentItem } from './DocumentItem';

import { useArtyContext } from '/src/Contexts/ArtyContext';
import { ScrollBarStylesGenerator } from '/src/utils';
import { NewColors } from '/src/globalStyles/colors';

type Props = {
  setDuplicateFilesIds: Dispatch<SetStateAction<[] | string[]>>;
  setDocuments: Dispatch<SetStateAction<[] | DocumentType[]>>;
  duplicateFilesIds: [] | string[];
  documents: [] | DocumentType[];
};

export const AddDocument = ({ setDuplicateFilesIds, duplicateFilesIds, setDocuments, documents }: Props) => {
  const { isMobile } = useArtyContext();

  const handleAddProof = () => {
    setDocuments([
      ...documents,
      {
        custom_document_type: '',
        document_type: '',
        id: uuidv4(),
        file: null,
      },
    ]);
  };

  const handleSelectDocumentType = (id: string, value: string) => {
    const index = documents.findIndex((document: DocumentType) => document.id === id);
    setDocuments([
      ...documents.slice(0, index),
      { ...documents[index], custom_document_type: '', document_type: value },
      ...documents.slice(index + 1),
    ]);
  };

  const handleChangeCustomType = (id: string, value: string) => {
    const index = documents.findIndex((document: DocumentType) => document.id === id);
    setDocuments([
      ...documents.slice(0, index),
      { ...documents[index], custom_document_type: value },
      ...documents.slice(index + 1),
    ]);
  };

  const handleChangeFile = (id: string, file: File) => {
    const isDuplicate = documents.findIndex((document: DocumentType) => document.file?.name === file.name);

    if (isDuplicate !== -1) {
      setDuplicateFilesIds([...duplicateFilesIds, id]);
    }
    const findDuplicateIndex = duplicateFilesIds.findIndex((item) => item === id);

    if (isDuplicate === -1 && findDuplicateIndex !== -1) {
      setDuplicateFilesIds(duplicateFilesIds.filter((item) => item !== id));
    }

    const index = documents.findIndex((document: DocumentType) => document.id === id);
    setDocuments([
      ...documents.slice(0, index),
      { ...documents[index], file: file },
      ...documents.slice(index + 1),
    ]);
  };

  const handleRemoveDocument = (id: string) => {
    const index = documents.findIndex((document: DocumentType) => document.id === id);
    setDocuments([...documents.slice(0, index), ...documents.slice(index + 1)]);
  };

  return (
    <Box
      sx={{
        flexDirection: 'column',
        padding: '12px',
        display: 'flex',
        ...ScrollBarStylesGenerator('450px', '', isMobile ? '4px' : '12px'),
      }}
    >
      <Typography
        sx={{
          fontSize: isMobile ? 14 : 16,
          fontWeight: 600,
        }}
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
      {documents.map((document: DocumentType) => {
        return (
          <DocumentItem
            handleSelectDocumentType={handleSelectDocumentType}
            handleChangeCustomType={handleChangeCustomType}
            handleRemoveDocument={handleRemoveDocument}
            duplicateFilesIds={duplicateFilesIds}
            handleChangeFile={handleChangeFile}
            document={document}
            key={document.id}
          />
        );
      })}
      {documents.length < 5 && (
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
