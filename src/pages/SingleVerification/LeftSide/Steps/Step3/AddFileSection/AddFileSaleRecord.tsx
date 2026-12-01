import { UploadSimpleIcon, FileTextIcon, InfoIcon } from '@phosphor-icons/react';
import { Typography, TextField, MenuItem, Box } from '@mui/material';

import styles from './styles.module.scss';

import { useSingleVerificationContext } from '/src/Contexts/SingleVerificationContext';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';

const DocumentTypeOptions = [
  { value: 'INVOICE', label: 'Invoice' },
  { label: 'Signed sale agreement', value: 'SIGNED_SALE_AGREEMENT' },
  { value: 'GALLERY_OR_MARKETPLACE_STATEMENT', label: 'Gallery or marketplace statement' },
  { value: 'SALES_RECEIPT', label: 'Sales receipt' },
  { value: 'OTHER', label: 'Other' },
];

export const AddFileSaleRecord = () => {
  const { setStep3Errors, setStep3Data, step3Errors, step3Data } = useSingleVerificationContext();
  const { isMobile } = useArtyContext();

  const validateField = (field: string, value: any) => {
    if (!value) {
      setStep3Errors((prev: any) => ({ ...prev, [field]: 'Required' }));
    } else {
      setStep3Errors((prev: any) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  // @ts-ignore
  const handleChangeFile = (event) => {
    setStep3Data({ ...step3Data, saleRecord: { ...step3Data?.saleRecord, file: event.target.files[0] } });
    if (event.target.files[0]) {
      validateField('saleRecordOrPaymentRecord', event.target.files[0]);
    }
  };

  const handleChangeDocumentType = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setStep3Data({
      ...step3Data,
      saleRecord: { ...step3Data?.saleRecord, saleDocumentType: event.target.value },
    });
    validateField('saleDocumentType', event.target.value);
  };

  return (
    <Box
      sx={{
        backgroundColor: NewColors().cardBackground + 50,
        width: isMobile ? '100%' : '50%',
        border: `1px solid #6b728038`,
        flexDirection: 'column',
        borderRadius: '16px',
        padding: '12px',
        display: 'flex',
      }}
    >
      <Box sx={{ display: 'flex', gap: '12px' }}>
        <Box
          sx={{
            backgroundColor: NewColors().cardBackground,
            justifyContent: 'center',
            borderRadius: '10px',
            alignItems: 'center',
            display: 'flex',
            height: '32px',
            width: '32px',
          }}
        >
          <FileTextIcon color={NewColors().primary} size={20} />
        </Box>
        <Box sx={{ width: 'calc(100% - 45px)', flexDirection: 'column', display: 'flex' }}>
          <Typography>A record of the sale or the other</Typography>
          <Typography
            sx={{
              fontSize: 12,
            }}
            color={NewColors().textSecondary}
          >
            A gallery or marketplace statement, invoice or agreement that names the artwork and price.
          </Typography>
        </Box>
      </Box>
      <div className={`${styles.file_area}`}>
        <label
          style={{
            cursor: 'pointer',
            width: '100%',
          }}
          htmlFor="sale-record-upload"
        >
          {step3Data?.saleRecord?.file ? (
            <Box sx={{ alignItems: 'center', display: 'flex', gap: '16px' }}>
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
                  {Math.round(step3Data?.saleRecord?.file?.size / 1024)}KB
                </Typography>
              </Box>
            </Box>
          ) : (
            <Box
              sx={{
                justifyContent: 'center',
                alignItems: 'center',
                display: 'flex',
              }}
            >
              <div className={styles.label}>
                <div className={styles.browse_files}>
                  <Box
                    sx={{
                      alignItems: 'center',
                      display: 'flex',
                      gap: '24px',
                    }}
                  >
                    <Box sx={{}}>
                      <UploadSimpleIcon color={NewColors().textSecondary} size={22} />
                    </Box>
                    <Box>
                      <Typography>Add a file</Typography>
                      <Typography
                        sx={{
                          fontSize: 12,
                        }}
                        color={NewColors().textSecondary}
                      >
                        PDF, JPG, PNG or WebP · up to 10 MB
                      </Typography>
                    </Box>
                  </Box>
                </div>
              </div>
            </Box>
          )}

          <input
            className={styles.default_file_input}
            accept=".png,.jpg,.webp,.pdf"
            onChange={handleChangeFile}
            id="sale-record-upload"
            type="file"
            multiple
            hidden
          />
        </label>
      </div>

      {step3Data?.saleRecord?.file && (
        <Box sx={{ mt: '12px' }}>
          <Typography
            sx={{
              fontWeight: 600,
              fontSize: 14,
              pb: '4px',
            }}
            color={NewColors().textSecondary}
          >
            What is this document?
          </Typography>

          <TextField
            slotProps={{
              select: {
                renderValue: (value) => {
                  if (!value || typeof value !== 'string') {
                    return <span style={{ color: NewColors().borderColor }}>Choose type</span>;
                  }
                  const found = DocumentTypeOptions.find((o) => o.value === value);
                  return found?.label ?? value;
                },
                displayEmpty: true,
              },
            }}
            value={step3Data?.saleRecord?.saleDocumentType || ''}
            onChange={handleChangeDocumentType}
            size="medium"
            fullWidth
            select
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
          </TextField>
          {step3Errors?.saleDocumentType && (
            <Box
              sx={{
                alignItems: 'center',
                width: 'max-content',
                display: 'flex',
                gap: '6px',
                mt: '2px',
              }}
            >
              <InfoIcon color={NewColors().invalid} size={14} />
              <Typography
                sx={{
                  fontSize: 12,
                }}
                color={NewColors().invalid}
                component={'span'}
              >
                Choose what kind of sale document this is.
              </Typography>
            </Box>
          )}
        </Box>
      )}
    </Box>
  );
};
