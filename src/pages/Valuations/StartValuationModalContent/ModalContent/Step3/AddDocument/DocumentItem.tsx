import { SelectChangeEvent, Typography, TextField, MenuItem, Select, Button, Box } from '@mui/material';
import { useRef } from 'react';

import { DocumentTypeOptions, DocumentType } from '/src/pages/Artworks/constants';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';

type Props = {
  handleSelectDocumentType: (id: string, value: string) => void;
  handleChangeCustomType: (id: string, value: string) => void;
  handleChangeFile: (id: string, file: File) => void;
  handleRemoveDocument: (id: string) => void;
  // duplicateFilesIds: [] | string[];
  document: DocumentType;
};

export const DocumentItem = ({
  handleSelectDocumentType,
  handleChangeCustomType,
  handleRemoveDocument,
  // duplicateFilesIds,
  handleChangeFile,
  document,
}: Props) => {
  const { isMobile } = useArtyContext();
  const fileInputRef = useRef<HTMLInputElement>(null);

  return (
    <Box
      sx={{
        backgroundColor: NewColors().cardBackground,
        flexDirection: 'column',
        ...BoxShadowStyles,
        padding: '12px',
        display: 'flex',
        width: '100%',
        mt: '12px',
      }}
    >
      <Box
        sx={{
          flexDirection: isMobile ? 'column-reverse' : 'row',
          display: 'flex',
          width: '100%',
          gap: '12px',
        }}
      >
        <Box sx={{ width: isMobile ? '100%' : '50%', flexDirection: 'column', display: 'flex' }}>
          <Typography
            sx={{
              fontSize: isMobile ? 10 : 14,
              pb: isMobile ? '2px' : '4px',
              fontWeight: 600,
            }}
            color={NewColors().textSecondary}
          >
            Document Type *
          </Typography>
          <Select
            onChange={(event: SelectChangeEvent) => handleSelectDocumentType(document.id, event.target.value)}
            value={document.document_type}
          >
            {DocumentTypeOptions.map((option: { label: string; value: string }) => {
              return (
                <MenuItem
                  sx={{
                    fontSize: '14px',
                  }}
                  value={option.value}
                  key={option.value}
                >
                  {option.label}
                </MenuItem>
              );
            })}
          </Select>
        </Box>

        <Box
          sx={{
            width: isMobile ? '100%' : '50%',
            flexDirection: 'column',
            position: 'relative',
            display: 'flex',
          }}
        >
          <Typography
            sx={{
              fontSize: isMobile ? 10 : 14,
              pb: isMobile ? '2px' : '4px',
              fontWeight: 600,
            }}
            color={NewColors().textSecondary}
          >
            Upload File *
          </Typography>
          {/* <TextField
            slotProps={{
              htmlInput: {
                accept: 'image/png,image/jpeg,application/pdf',
              },
            }}
            // @ts-ignore
            onChange={(event) => handleChangeFile(document.id, event.target.files[0])}
            value={document.file}
            autoComplete="off"
            ref={fileInputRef}
            size="small"
            type="file"
            hidden
          /> */}

          <Box>
            <>
              <input
                onChange={(event) => {
                  const file = event.target.files?.[0];

                  if (file) {
                    handleChangeFile(document.id, file);
                  }
                }}
                accept="image/png,image/jpeg,application/pdf"
                ref={fileInputRef}
                type="file"
                hidden
              />

              <Box
                sx={{
                  border: `1px solid ${NewColors().borderColor}`,
                  color: NewColors().textSecondary,
                  textOverflow: 'ellipsis',
                  borderRadius: '10px',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  padding: '6px 8px',
                  maxWidth: '800px',
                  cursor: 'pointer',
                  height: '40px',
                }}
                onClick={() => fileInputRef.current?.click()}
              >
                {document.file ? <>📄 {document.file.name}</> : 'Choose file'}
              </Box>
            </>
          </Box>

          {/* @ts-ignore */}
          {/* {duplicateFilesIds.includes(document.id) && (
            <Typography
              sx={{ position: 'absolute', bottom: '-16px', left: '4px' }}
              color={NewColors().invalid}
              fontSize={10}
            >
              Duplicate file
            </Typography>
          )} */}
        </Box>
      </Box>

      <Box
        sx={{
          flexDirection: isMobile ? 'column' : 'row',
          justifyContent: 'space-between',
          mt: isMobile ? '0' : '12px',
          alignItems: 'center',
          display: 'flex',
          width: '100%',
          gap: '12px',
        }}
      >
        <Box
          sx={{
            width: isMobile ? '100%' : '50%',
            height: isMobile ? '' : '40px',
          }}
        >
          {document.document_type === 'OTHER' && (
            <TextField
              sx={{ width: isMobile ? '100%' : 'calc(100% - 12px)', mt: isMobile ? '12px' : '0' }}
              onChange={(event) => handleChangeCustomType(document.id, event.target.value)}
              value={document.custom_document_type}
              placeholder="Custom Type"
              // disabled={isLoading}
              autoComplete="off"
              size="small"
            />
          )}
        </Box>
        <Button
          sx={{
            // width: 'max-content',
            fontSize: '11px',
            height: '32px',
          }}
          onClick={() => handleRemoveDocument(document.id)}
          fullWidth={isMobile}
          variant="contained"
          color="error"
          size="small"
        >
          Remove
        </Button>
      </Box>
    </Box>
  );
};
