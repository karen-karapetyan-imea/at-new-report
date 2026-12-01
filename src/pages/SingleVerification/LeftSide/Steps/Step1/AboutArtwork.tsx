import { Typography, TextField, MenuItem, Checkbox, Box } from '@mui/material';
import { InfoIcon } from '@phosphor-icons/react';
import { ChangeEvent } from 'react';

import { useSingleVerificationContext } from '/src/Contexts/SingleVerificationContext';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';

export const AboutArtwork = () => {
  const { isMobile } = useArtyContext();
  const { setStep1Errors, setStep1Data, step1Errors, step1Data } = useSingleVerificationContext();

  const validateField = (field: string, value: any) => {
    if (!value) {
      setStep1Errors((prev: any) => ({ ...prev, [field]: 'Required' }));
    } else {
      setStep1Errors((prev: any) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const handleChangeTitle = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setStep1Data({ ...step1Data, aboutArtwork: { ...step1Data?.aboutArtwork, title: event.target.value } });
    validateField('title', event.target.value);
  };

  const handleChangeArtist = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setStep1Data({
      ...step1Data,
      aboutArtwork: { ...step1Data?.aboutArtwork, artistName: event.target.value },
    });
    validateField('artistName', event.target.value);
  };

  const handleChangeArtYear = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setStep1Data({
      ...step1Data,
      aboutArtwork: {
        ...step1Data?.aboutArtwork,
        creationYear:
          Number(event.target.value) < 0 ? 0 : Number(event.target.value) > 2026 ? 2026 : event.target.value,
      },
    });
    validateField('creationYear', event.target.value);
  };

  const handleChangeMedium = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setStep1Data({
      ...step1Data,
      aboutArtwork: { ...step1Data?.aboutArtwork, medium: event.target.value },
    });
    validateField('medium', event.target.value);
  };

  const handleChangeArtworkHeight = (event: React.ChangeEvent<HTMLInputElement>) => {
    setStep1Data({
      ...step1Data,
      aboutArtwork: {
        ...step1Data?.aboutArtwork,
        height: Number(event.target.value) < 0 ? 0 : event.target.value,
      },
    });
    validateField('height', event.target.value);
  };

  const handleChangeArtworkWidth = (event: React.ChangeEvent<HTMLInputElement>) => {
    setStep1Data({
      ...step1Data,
      aboutArtwork: {
        ...step1Data?.aboutArtwork,
        width: Number(event.target.value) < 0 ? 0 : event.target.value,
      },
    });
    validateField('width', event.target.value);
  };

  const handleChangeArtworkDepth = (event: React.ChangeEvent<HTMLInputElement>) => {
    setStep1Data({
      ...step1Data,
      aboutArtwork: {
        ...step1Data?.aboutArtwork,
        depth: Number(event.target.value) < 0 ? 0 : event.target.value,
      },
    });
  };

  const handleChangeUnit = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setStep1Data({
      ...step1Data,
      aboutArtwork: { ...step1Data?.aboutArtwork, sizeUnit: event.target.value },
    });
    validateField('sizeUnit', event.target.value);
  };

  const handleChangeCreationYearCirca = (event: ChangeEvent<HTMLInputElement>) => {
    setStep1Data({
      ...step1Data,
      aboutArtwork: { ...step1Data?.aboutArtwork, creationYearCirca: event.target.checked },
    });
  };

  return (
    <Box sx={{ flexDirection: 'column', display: 'flex' }}>
      <Typography
        sx={{
          fontWeight: 500,
          fontSize: 18,
        }}
      >
        About the artwork
      </Typography>
      <Typography
        sx={{
          fontWeight: 400,
          fontSize: 14,
        }}
        color={NewColors().textSecondary}
      >
        Describe it as it would appear on a wall label or in a catalogue.
      </Typography>
      <Box
        sx={{
          width: '100%',
          mt: '16px',
          mb: '16px',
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
              Title *
            </Typography>
            <TextField
              helperText={
                step1Errors?.title && (
                  <Box
                    sx={{
                      alignItems: 'center',
                      width: 'max-content',
                      display: 'flex',
                      gap: '6px',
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
                      Enter the artwork’s title. If it has none, write “Untitled”.
                    </Typography>
                  </Box>
                )
              }
              sx={{
                mb: isMobile ? '8px' : '12px',
                width: '100%',
              }}
              slotProps={{
                formHelperText: { component: 'div' },
              }}
              value={step1Data?.aboutArtwork?.title || ''}
              placeholder="e.g. Orchard at Dusk"
              onChange={handleChangeTitle}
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
              Artist *
            </Typography>

            <TextField
              helperText={
                step1Errors?.artistName && (
                  <Box
                    sx={{
                      width: isMobile ? '100%' : 'max-content',
                      alignItems: 'center',
                      display: 'flex',
                      gap: '6px',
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
                      Enter the artist’s name as it should appear on the certificate.
                    </Typography>
                  </Box>
                )
              }
              sx={{
                mb: isMobile ? '8px' : '12px',
                width: '100%',
              }}
              slotProps={{
                formHelperText: { component: 'div' },
              }}
              value={step1Data?.aboutArtwork?.artistName || ''}
              onChange={handleChangeArtist}
              placeholder="e.g. Mara Voss"
              autoComplete="off"
              size="medium"
            />
          </Box>
        </Box>

        <Box
          sx={{
            flexDirection: isMobile ? 'column' : 'row',
            mb: isMobile ? '8px' : '12px',
            display: 'flex',
            width: '100%',
            gap: '16px',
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
              Year made *
            </Typography>
            <TextField
              helperText={
                step1Errors?.creationYear && (
                  <Box
                    sx={{
                      alignItems: 'center',
                      width: 'max-content',
                      display: 'flex',
                      gap: '6px',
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
                      Enter the year the artwork was made.
                    </Typography>
                  </Box>
                )
              }
              slotProps={{
                formHelperText: { component: 'div' },
              }}
              sx={{ mb: isMobile ? '8px' : '0px', width: '100%' }}
              value={step1Data?.aboutArtwork?.creationYear || ''}
              onChange={handleChangeArtYear}
              placeholder="e.g. 2024"
              autoComplete="off"
              type="number"
              size="medium"
            />

            <Box sx={{ alignItems: 'center', display: 'flex', gap: '6px', mt: '4px' }}>
              <Checkbox
                checked={step1Data?.aboutArtwork?.creationYearCirca || false}
                onChange={handleChangeCreationYearCirca}
              />
              <Typography
                sx={{
                  fontSize: 14,
                }}
              >
                This is an approximate year (circa)
              </Typography>
            </Box>
          </Box>
          <Box sx={{ width: isMobile ? '100%' : '50%', flexDirection: 'column', display: 'flex' }}>
            <Typography
              sx={{
                fontSize: isMobile ? 10 : 14,
                pb: isMobile ? '2px' : '4px',
                fontWeight: 600,
              }}
              color={NewColors().textSecondary}
            >
              Medium *
            </Typography>
            <TextField
              helperText={
                step1Errors?.medium && (
                  <Box
                    sx={{
                      alignItems: 'center',
                      width: 'max-content',
                      display: 'flex',
                      gap: '6px',
                      mb: '0px',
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
                      Enter the medium, for example “Oil on canvas”.
                    </Typography>
                  </Box>
                )
              }
              slotProps={{
                formHelperText: { component: 'div' },
              }}
              sx={{ mb: isMobile ? '8px' : '0px', width: '100%' }}
              value={step1Data?.aboutArtwork?.medium || ''}
              placeholder="e.g. Oil on canvas"
              onChange={handleChangeMedium}
              autoComplete="off"
              size="medium"
            />
          </Box>
        </Box>

        <Typography
          sx={{
            fontSize: isMobile ? 10 : 14,
            pb: isMobile ? '2px' : '4px',
            fontWeight: 600,
          }}
          color={NewColors().textSecondary}
        >
          Size *
        </Typography>
        <Box
          sx={{
            gap: isMobile ? '2px' : '6px',
            alignItems: 'center',
            display: 'flex',
            width: '100%^',
          }}
        >
          <TextField
            value={step1Data?.aboutArtwork?.height || ''}
            sx={{ width: isMobile ? '24%' : '27%' }}
            onChange={handleChangeArtworkHeight}
            placeholder="Height"
            autoComplete="off"
            type="number"
            size="medium"
          />
          <Typography
            sx={{
              fontWeight: isMobile ? 400 : 500,
              fontSize: isMobile ? 10 : 16,
            }}
            color={NewColors().textSecondary}
          >
            X
          </Typography>
          <TextField
            value={step1Data?.aboutArtwork?.width || ''}
            sx={{ width: isMobile ? '24%' : '27%' }}
            onChange={handleChangeArtworkWidth}
            placeholder="Width"
            autoComplete="off"
            type="number"
            size="medium"
          />
          <Typography
            sx={{
              fontWeight: isMobile ? 400 : 500,
              fontSize: isMobile ? 10 : 16,
            }}
            color={NewColors().textSecondary}
          >
            X
          </Typography>
          <TextField
            value={step1Data?.aboutArtwork?.depth || ''}
            sx={{ width: isMobile ? '24%' : '27%' }}
            onChange={handleChangeArtworkDepth}
            placeholder="Depth (optional)"
            autoComplete="off"
            type="number"
            size="medium"
          />

          <TextField
            sx={{
              width: isMobile ? '24%' : '15%',
              ml: '12px',
            }}
            value={step1Data?.aboutArtwork?.sizeUnit || ''}
            onChange={handleChangeUnit}
            size="medium"
            select
          >
            <MenuItem value={'INCH'}>inch</MenuItem>
            <MenuItem value={'CM'}>cm</MenuItem>
          </TextField>
        </Box>
        {(step1Errors?.height || step1Errors?.width || step1Errors?.sizeUnit) && (
          <Box
            sx={{
              alignItems: 'center',
              width: 'max-content',
              display: 'flex',
              gap: '6px',
              mt: '6px',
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
              Enter the height and the width.
            </Typography>
          </Box>
        )}
      </Box>
    </Box>
  );
};
