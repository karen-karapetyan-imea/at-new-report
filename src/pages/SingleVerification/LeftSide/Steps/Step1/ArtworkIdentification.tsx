import { Typography, TextField, MenuItem, Box } from '@mui/material';
import { CaretDownIcon } from '@phosphor-icons/react';
import { useState } from 'react';

import { ExpandableContent } from '/src/common/components/UI-Components/ExpandableContent';
import { useSingleVerificationContext } from '/src/Contexts/SingleVerificationContext';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';

const ObjectTypeOptions = [
  { value: 'PAINTING', label: 'Painting' },
  { label: 'Work on Paper', value: 'WORK_ON_PAPER' },
  { value: 'PRINT', label: 'Print' },
  { value: 'PHOTOGRAPH', label: 'Photograph' },
  { value: 'SCULPTURE', label: 'Sculpture' },
  { value: 'CERAMIC', label: 'Ceramic' },
  { value: 'TEXTILE', label: 'Textile' },
  { value: 'INSTALLATION', label: 'Installation' },
  { label: 'Digital work', value: 'DIGITAL_WORK' },
  { value: 'OTHER', label: 'Other' },
];

export const ArtworkIdentification = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  const { isMobile } = useArtyContext();
  const { setStep1Data, step1Data } = useSingleVerificationContext();

  const handleToggleExpand = () => setIsExpanded((expanded) => !expanded);

  const handleChangeObjectType = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setStep1Data({
      ...step1Data,
      artworkIdentification: { ...step1Data?.artworkIdentification, objectType: event.target.value },
    });
  };

  const handleChangeEdition = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setStep1Data({
      ...step1Data,
      artworkIdentification: { ...step1Data?.artworkIdentification, edition: event.target.value },
    });
  };

  const handleChangeInventoryNumber = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setStep1Data({
      ...step1Data,
      artworkIdentification: { ...step1Data?.artworkIdentification, inventoryNumber: event.target.value },
    });
  };

  const handleChangeSignatureMarkings = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setStep1Data({
      ...step1Data,
      artworkIdentification: { ...step1Data?.artworkIdentification, signatureMarkings: event.target.value },
    });
  };

  const handleChangeDistinguishingFeatures = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setStep1Data({
      ...step1Data,
      artworkIdentification: {
        ...step1Data?.artworkIdentification,
        distinguishingFeatures: event.target.value,
      },
    });
  };

  return (
    <Box
      sx={{
        backgroundColor: NewColors().cardBackground + 50,
        border: `1px solid #6b728038`,
        borderRadius: '16px',
        mb: '12px',
      }}
    >
      <ExpandableContent collapsedSize={62} open={isExpanded} duration={320}>
        <Box
          sx={{
            padding: '12px',
          }}
        >
          <Box
            sx={{
              borderBottom: `1px solid ${NewColors().borderColor}`,
              flexDirection: 'column',
              cursor: 'pointer',
              display: 'flex',
              width: '100%',
              pb: '12px',
            }}
            onClick={handleToggleExpand}
          >
            <Box sx={{ justifyContent: 'space-between', display: 'flex', width: '100%' }}>
              <Box sx={{ alignItems: 'center', display: 'flex', gap: '6px' }}>
                <Box
                  sx={{
                    transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
                    transition: 'transform 0.3s',
                  }}
                >
                  <CaretDownIcon size={18} />
                </Box>
                <Typography component={'span'}>Artwork identification</Typography>
              </Box>
              <Typography
                sx={{
                  fontSize: 14,
                }}
                color={NewColors().textSecondary}
              >
                Optional
              </Typography>
            </Box>
            <Typography
              sx={{
                fontSize: 14,
                pl: '24px',
              }}
              color={NewColors().textSecondary}
            >
              Helps our team match this exact artwork to your documents.
            </Typography>
          </Box>
          <Box
            sx={{
              width: '100%',
              mt: '16px',
            }}
          >
            <Box
              sx={{
                flexDirection: isMobile ? 'column' : 'row',
                gap: isMobile ? '' : '16px',
                display: 'flex',
                width: '100%',
              }}
            >
              <Box sx={{ width: isMobile ? '100%' : '50%' }}>
                <Typography
                  sx={{
                    fontSize: isMobile ? 10 : 14,
                    pb: isMobile ? '2px' : '4px',
                    fontWeight: 600,
                  }}
                  color={NewColors().textSecondary}
                >
                  Object type
                </Typography>

                <TextField
                  slotProps={{
                    select: {
                      renderValue: (value) => {
                        if (!value || typeof value !== 'string') {
                          return <span style={{ color: NewColors().borderColor }}>Choose type</span>;
                        }
                        const found = ObjectTypeOptions.find((o) => o.value === value);
                        return found?.label ?? value;
                      },
                      displayEmpty: true,
                    },
                  }}
                  value={step1Data?.artworkIdentification?.objectType || ''}
                  onChange={handleChangeObjectType}
                  size="medium"
                  fullWidth
                  select
                >
                  {ObjectTypeOptions.map((option: { label: string; value: string }) => {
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
              </Box>

              <Box sx={{ width: isMobile ? '100%' : '50%', mt: isMobile ? '8px' : '' }}>
                <Typography
                  sx={{
                    fontSize: isMobile ? 10 : 14,
                    pb: isMobile ? '2px' : '4px',
                    fontWeight: 600,
                  }}
                  color={NewColors().textSecondary}
                >
                  Edition
                </Typography>
                <TextField
                  sx={{
                    mb: isMobile ? '8px' : '12px',
                    width: '100%',
                  }}
                  value={step1Data?.artworkIdentification?.edition || ''}
                  helperText="For prints, casts or photographs."
                  onChange={handleChangeEdition}
                  placeholder="e.g. 3/10"
                  autoComplete="off"
                  size="medium"
                />
              </Box>
            </Box>

            <Box
              sx={{
                flexDirection: isMobile ? 'column' : 'row',
                gap: isMobile ? '' : '16px',
                display: 'flex',
                width: '100%',
              }}
            >
              <Box sx={{ width: isMobile ? '100%' : '50%' }}>
                <Typography
                  sx={{
                    fontSize: isMobile ? 10 : 14,
                    pb: isMobile ? '2px' : '4px',
                    fontWeight: 600,
                  }}
                  color={NewColors().textSecondary}
                >
                  Inventory or catalogue number
                </Typography>
                <TextField
                  sx={{
                    mb: isMobile ? '8px' : '12px',
                    width: '100%',
                  }}
                  value={step1Data?.artworkIdentification?.inventoryNumber || ''}
                  onChange={handleChangeInventoryNumber}
                  placeholder="e.g. MV-2025-014"
                  autoComplete="off"
                  size="medium"
                />
              </Box>

              <Box sx={{ width: isMobile ? '100%' : '50%' }}>
                <Typography
                  sx={{
                    fontSize: isMobile ? 10 : 14,
                    pb: isMobile ? '2px' : '4px',
                    fontWeight: 600,
                  }}
                  color={NewColors().textSecondary}
                >
                  Signature, inscriptions or markings
                </Typography>

                <TextField
                  sx={{
                    mb: isMobile ? '8px' : '12px',
                    width: '100%',
                  }}
                  placeholder="e.g. Signed lower right, titled and dated on reverse"
                  value={step1Data?.artworkIdentification?.signatureMarkings || ''}
                  onChange={handleChangeSignatureMarkings}
                  autoComplete="off"
                  size="medium"
                />
              </Box>
            </Box>

            <Box sx={{ width: '100%' }}>
              <Typography
                sx={{
                  fontSize: isMobile ? 10 : 14,
                  pb: isMobile ? '2px' : '4px',
                  fontWeight: 600,
                }}
                color={NewColors().textSecondary}
              >
                Distinguishing features
              </Typography>

              <TextField
                placeholder="e.g. Gallery label on reverse, small repaired tear top left"
                value={step1Data?.artworkIdentification?.distinguishingFeatures || ''}
                sx={{
                  width: '100%',
                }}
                onChange={handleChangeDistinguishingFeatures}
                autoComplete="off"
                size="small"
                minRows={4}
                maxRows={4}
                multiline
              />
            </Box>
          </Box>
        </Box>
      </ExpandableContent>
    </Box>
  );
};
