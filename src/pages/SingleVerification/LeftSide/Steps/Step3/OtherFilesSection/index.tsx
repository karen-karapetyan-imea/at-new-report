import { Typography, Button, Box } from '@mui/material';
import { PlusIcon } from '@phosphor-icons/react';

import { useSingleVerificationContext } from '/src/Contexts/SingleVerificationContext';
import { NewColors } from '/src/globalStyles/colors';

export const OtherFilesSection = () => {
  const { setStep3Data, step3Data } = useSingleVerificationContext();

  // @ts-ignore
  const handleChangeFile = (event) => {
    setStep3Data({
      ...step3Data,
      other: [...(step3Data?.other || []), event.target.files[0]],
    });
  };

  return (
    <Box sx={{ pb: '12px' }}>
      <Typography
        sx={{
          fontSize: 14,
        }}
      >
        Other supporting files{' '}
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
      <Typography
        sx={{
          fontSize: 12,
          mb: '12px',
        }}
        color={NewColors().textSecondary}
      >
        For example, messages with the buyer that confirm the sale.
      </Typography>
      {step3Data?.other?.map((file: File, index: number) => {
        return (
          <Box
            sx={{
              backgroundColor: NewColors().cardBackground + 50,
              justifyContent: 'space-between',
              border: `1px solid #6b728038`,
              alignItems: 'center',
              borderRadius: '10px',
              padding: '8px 12px',
              display: 'flex',
              gap: '16px',
              mb: '8px',
            }}
            key={index}
          >
            <Box sx={{ alignItems: 'center', display: 'flex', gap: '12px' }}>
              <Box
                sx={{
                  border: `1px solid ${NewColors().borderColor}`,
                  backgroundColor: NewColors().mineBackground,
                  justifyContent: 'center',
                  alignItems: 'center',
                  borderRadius: '4px',
                  display: 'flex',
                  height: '42px',
                  padding: '4px',
                }}
              >
                <Typography
                  sx={{
                    fontSize: 10,
                  }}
                  color={NewColors().textSecondary}
                >
                  {file.type.split('/')[1]}
                </Typography>
              </Box>
              <Box sx={{ alignItems: 'flex-start', flexDirection: 'column', display: 'flex' }}>
                <Typography
                  sx={{
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    maxWidth: '310px',
                    fontSize: 12,
                  }}
                >
                  {file.name}
                </Typography>
                <Typography
                  sx={{
                    fontSize: 10,
                  }}
                  color={NewColors().textSecondary}
                >
                  {Math.round(file.size / 1024)}KB
                </Typography>
              </Box>
            </Box>
          </Box>
        );
      })}
      <Button
        sx={{
          '&:hover': {
            backgroundColor: '#1D2939',
            borderColor: '#475467',
            color: '#FFFFFF',
          },
          '&:active': {
            backgroundColor: '#344054',
          },
          transition: 'background-color 0.3s, border-color 0.3s',
          backgroundColor: 'transparent',
          borderColor: '#344054',
          textTransform: 'none',
          borderRadius: '10px',
          color: '#FFFFFF',
          fontSize: '14px',
          fontWeight: 500,
          lineHeight: 1,
          height: 40,
          mt: '12px',
          px: 2,
        }}
        startIcon={<PlusIcon weight="regular" size={18} />}
        variant="outlined"
        component="label"
      >
        Add a file
        <input
          accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
          onChange={handleChangeFile}
          type="file"
          hidden
        />
      </Button>
    </Box>
  );
};
