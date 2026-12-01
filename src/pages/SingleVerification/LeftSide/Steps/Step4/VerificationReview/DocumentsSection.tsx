import { LockSimpleIcon } from '@phosphor-icons/react';
import { Typography, Box } from '@mui/material';

import { useSingleVerificationContext } from '/src/Contexts/SingleVerificationContext';
import { NewColors } from '/src/globalStyles/colors';

const DocumentTypeOptions = [
  { value: 'INVOICE', label: 'Invoice' },
  { label: 'Signed sale agreement', value: 'SIGNED_SALE_AGREEMENT' },
  { value: 'GALLERY_OR_MARKETPLACE_STATEMENT', label: 'Gallery or marketplace statement' },
  { value: 'SALES_RECEIPT', label: 'Sales receipt' },
  { value: 'OTHER', label: 'Other' },
  { value: 'BANK_TRANSFER_CONFIRMATION', label: 'Bank transfer confirmation' },
  { label: 'Card or paypal receipt', value: 'CARD_OR_PAYPAL_RECEIPT' },
  { value: 'GALLERY_OR_MARKETPLACE_PAYOUT', label: 'Gallery or marketplace payout' },
  { value: 'RECEIPT_SIGNED_BY_BUYER', label: 'Receipt signed by buyer' },
];

export const DocumentsSection = () => {
  const { setActiveStep, step3Data } = useSingleVerificationContext();

  const handleGoStep3 = () => {
    setActiveStep(3);
  };

  return (
    <Box sx={{ borderTop: `1px solid ${NewColors().borderColor}`, pt: '16px', mt: '16px' }}>
      <Box
        sx={{
          justifyContent: 'space-between',
          alignItems: 'center',
          display: 'flex',
          width: '100%',
          mb: '12px',
        }}
      >
        <Box sx={{ alignItems: 'center', display: 'flex' }}>
          <Typography
            sx={{
              fontWeight: 500,
              fontSize: 14,
              mr: '8px',
            }}
            component={'span'}
          >
            Documents
          </Typography>
          <LockSimpleIcon color={NewColors().textSecondary} size={14} />
          <Typography
            sx={{
              fontSize: 12,
              ml: '4px',
            }}
            color={NewColors().textSecondary}
            component={'span'}
          >
            Private
          </Typography>
        </Box>
        <Typography
          sx={{
            '&:hover': { color: 'white' },
            transition: 'color 0.3s ease',
            textDecoration: 'underline',
            cursor: 'pointer',
            fontWeight: 500,
            fontSize: 14,
          }}
          color={NewColors().textSecondary}
          onClick={handleGoStep3}
          component={'span'}
        >
          Edit
        </Typography>
      </Box>
      {step3Data?.saleRecord && (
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
                {step3Data?.saleRecord?.file?.type.split('/')[1]}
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
                {step3Data?.saleRecord?.file?.name}
              </Typography>
              <Typography
                sx={{
                  fontSize: 10,
                }}
                color={NewColors().textSecondary}
              >
                {DocumentTypeOptions.find((opt) => opt.value === step3Data?.saleRecord?.saleDocumentType)
                  ?.label || step3Data?.saleRecord?.saleDocumentType}{' '}
                · {Math.round(step3Data?.saleRecord?.file?.size / 1024)}KB
              </Typography>
            </Box>
          </Box>
        </Box>
      )}
      {step3Data?.paymentRecord && (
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
                {step3Data?.paymentRecord?.file?.type.split('/')[1]}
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
                {step3Data?.paymentRecord?.file?.name}
              </Typography>
              <Typography
                sx={{
                  fontSize: 10,
                }}
                color={NewColors().textSecondary}
              >
                {DocumentTypeOptions.find(
                  (opt) => opt.value === step3Data?.paymentRecord?.paymentDocumentType,
                )?.label || step3Data?.paymentRecord?.paymentDocumentType}{' '}
                · {Math.round(step3Data?.paymentRecord?.file?.size / 1024)}KB
              </Typography>
            </Box>
          </Box>
        </Box>
      )}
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
                  Supporting file · {Math.round(file.size / 1024)}KB
                </Typography>
              </Box>
            </Box>
          </Box>
        );
      })}
      {step3Data?.supportingNote && (
        <Typography
          sx={{
            fontSize: 12,
          }}
          color={NewColors().textSecondary}
        >
          Your note: “{step3Data?.supportingNote}”
        </Typography>
      )}
    </Box>
  );
};
