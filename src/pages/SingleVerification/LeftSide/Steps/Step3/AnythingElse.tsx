import { Typography, TextField, Box } from '@mui/material';
import { QuestionIcon } from '@phosphor-icons/react';
import { useState } from 'react';

import { DocumentsCountModalContent } from '../../../RightSide/DocumentsCountModalContent';

import { useSingleVerificationContext } from '/src/Contexts/SingleVerificationContext';
import { CommonModal } from '/src/common/components/UI-Components/CommonModal';
import { NewColors } from '/src/globalStyles/colors';

export const AnythingElse = () => {
  const [openDocumentsCountModal, setOpenDocumentsCountModal] = useState(false);

  const { setStep3Data, step3Data } = useSingleVerificationContext();

  const handleChangeSupportingNote = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setStep3Data({
      ...step3Data,
      supportingNote: event.target.value,
    });
  };

  const handleOpenDocumentsCount = () => {
    setOpenDocumentsCountModal(true);
  };

  return (
    <>
      <Typography
        sx={{
          fontSize: 14,
        }}
      >
        Anything else our team should know?{' '}
        <Typography
          sx={{
            fontSize: 12,
          }}
          color={NewColors().textSecondary}
          component={'span'}
        >
          (optional)
        </Typography>
      </Typography>
      <TextField
        sx={{
          width: '100%',
          mb: '12px',
          mt: '8px',
        }}
        placeholder="For example: the gallery paid me after deducting its commission."
        value={step3Data?.supportingNote || ''}
        onChange={handleChangeSupportingNote}
        autoComplete="off"
        size="small"
        minRows={4}
        maxRows={4}
        multiline
      />

      <Box
        sx={{
          '&:hover': {
            color: NewColors().textPrimary,
          },
          color: NewColors().textSecondary,
          textDecoration: 'underline',
          transition: 'color 0.3s',
          alignItems: 'center',
          width: 'max-content',
          cursor: 'pointer',
          display: 'flex',
          gap: '6px',
          mb: '12px',
        }}
        onClick={handleOpenDocumentsCount}
      >
        <QuestionIcon color={NewColors().textSecondary} size={16} />
        <Typography
          sx={{
            color: 'inherit',
            fontWeight: 600,
            fontSize: 14,
          }}
          component={'span'}
        >
          I don’t have these documents
        </Typography>
      </Box>
      <CommonModal
        modalContent={<DocumentsCountModalContent setOpenDocumentsCountModal={setOpenDocumentsCountModal} />}
        setOpenModal={setOpenDocumentsCountModal}
        open={openDocumentsCountModal}
        width="540px"
        padding="0"
      />
    </>
  );
};
