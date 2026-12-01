import { LockSimpleIcon, InfoIcon } from '@phosphor-icons/react';
import { Typography, TextField, Box } from '@mui/material';

import { useSingleVerificationContext } from '/src/Contexts/SingleVerificationContext';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';

export const AboutTheGallery = () => {
  const { isMobile } = useArtyContext();
  const { setStep2Errors, setStep2Data, step2Errors, step2Data } = useSingleVerificationContext();

  const validateField = (field: string, value: any) => {
    if (!value) {
      setStep2Errors((prev: any) => ({ ...prev, [field]: 'Required' }));
    } else {
      setStep2Errors((prev: any) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const handleChangeGalleryName = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setStep2Data({
      ...step2Data,
      aboutGallery: { ...step2Data?.aboutGallery, galleryName: event.target.value },
    });
    validateField('galleryName', event.target.value);
  };

  const handleChangeBuyerCountry = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setStep2Data({
      ...step2Data,
      aboutGallery: { ...step2Data?.aboutGallery, galleryCountry: event.target.value },
    });
    validateField('galleryCountry', event.target.value);
  };

  const handleChangeGalleryEmail = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setStep2Data({
      ...step2Data,
      aboutGallery: { ...step2Data?.aboutGallery, galleryEmail: event.target.value },
    });
  };

  const handleChangeGalleryBuyerName = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setStep2Data({
      ...step2Data,
      aboutGallery: { ...step2Data?.aboutGallery, galleryBuyerName: event.target.value },
    });
  };

  return (
    <Box sx={{ mt: '24px' }}>
      <Box sx={{ justifyContent: 'space-between', alignItems: 'center', display: 'flex' }}>
        <Typography component={'span'}>About the gallery or marketplace</Typography>
        <Box sx={{ alignItems: 'center', display: 'flex', gap: '4px', mr: '2px' }}>
          <LockSimpleIcon color={NewColors().textSecondary} size={14} />
          <Typography
            sx={{
              fontSize: 12,
            }}
            color={NewColors().textSecondary}
            component={'span'}
          >
            Private
          </Typography>
        </Box>
      </Box>
      <Typography
        sx={{
          fontSize: 14,
        }}
        color={NewColors().textSecondary}
      >
        Our team uses this to cross-check the sale. It never appears on your certificate.
      </Typography>

      <Box
        sx={{
          flexDirection: isMobile ? 'column' : 'row',
          gap: isMobile ? '' : '16px',
          display: 'flex',
          width: '100%',
          mt: '12px',
          mb: '8px',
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
            Gallery or marketplace name *
          </Typography>
          <TextField
            helperText={
              step2Errors?.galleryName && (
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
                    Enter the name of the gallery or marketplace.
                  </Typography>
                </Box>
              )
            }
            sx={{
              mb: isMobile ? '8px' : '12px',
              width: '100%',
            }}
            value={step2Data?.aboutGallery?.galleryName || ''}
            onChange={handleChangeGalleryName}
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
            Country *
          </Typography>

          <TextField
            helperText={
              step2Errors?.galleryCountry && (
                <Box
                  sx={{
                    width: isMobile ? '100%' : 'max-content',
                    alignItems: 'center',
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
                    Enter the country where the gallery or marketplace is based.
                  </Typography>
                </Box>
              )
            }
            sx={{
              mb: isMobile ? '8px' : '12px',
              width: '100%',
            }}
            value={step2Data?.aboutGallery?.galleryCountry || ''}
            onChange={handleChangeBuyerCountry}
            placeholder="e.g. France"
            autoComplete="off"
            size="medium"
          />
        </Box>
      </Box>

      <Typography
        sx={{
          fontSize: 16,
        }}
      >
        How can we reach the buyer?
      </Typography>

      <Box
        sx={{
          flexDirection: isMobile ? 'column' : 'row',
          gap: isMobile ? '' : '16px',
          display: 'flex',
          width: '100%',
          mt: '4px',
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
            Contact email{' '}
            <Typography
              sx={{
                fontSize: isMobile ? 10 : 14,
                fontWeight: 400,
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
            }}
            value={step2Data?.aboutGallery?.galleryEmail || ''}
            onChange={handleChangeGalleryEmail}
            placeholder="name@example.com"
            autoComplete="off"
            size="medium"
            type="email"
          />
        </Box>

        <Box sx={{ width: isMobile ? '100%' : '50%', mt: isMobile ? '6px' : '' }}>
          <Typography
            sx={{
              fontSize: isMobile ? 10 : 14,
              pb: isMobile ? '2px' : '4px',
              fontWeight: 600,
            }}
            color={NewColors().textSecondary}
          >
            Buyer’s name{' '}
            <Typography
              sx={{
                fontSize: isMobile ? 10 : 14,
                fontWeight: 400,
              }}
              color={NewColors().textSecondary}
              component={'span'}
            >
              (optional)
            </Typography>
          </Typography>

          <TextField
            value={step2Data?.aboutGallery?.galleryBuyerName || ''}
            sx={{
              width: '100%',
            }}
            onChange={handleChangeGalleryBuyerName}
            autoComplete="off"
            size="medium"
          />
          <Typography
            sx={{
              fontSize: 10,
              mb: '12px',
              mt: '6px',
            }}
            color={NewColors().textSecondary}
          >
            If the gallery shared it with you.
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};
