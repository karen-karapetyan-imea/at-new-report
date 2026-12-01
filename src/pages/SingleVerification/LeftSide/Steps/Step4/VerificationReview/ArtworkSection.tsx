import { Typography, Box } from '@mui/material';

import { useSingleVerificationContext } from '/src/Contexts/SingleVerificationContext';
import { useImagePreview } from '/src/hooks/useImagePreview';
import { NewColors } from '/src/globalStyles/colors';

export const ArtworkSection = () => {
  const { ImagePreviewDialog, openImage } = useImagePreview();
  const { setActiveStep, step1Data } = useSingleVerificationContext();

  const handleGoStep1 = () => {
    setActiveStep(1);
  };

  return (
    <>
      <Box
        sx={{
          borderBottom: `1px solid ${NewColors().borderColor}`,
          flexDirection: 'column',
          display: 'flex',
          pb: '16px',
          mb: '16px',
        }}
      >
        <Box sx={{ justifyContent: 'space-between', alignItems: 'center', display: 'flex', width: '100%' }}>
          <Typography
            sx={{
              fontWeight: 500,
              fontSize: 14,
            }}
            component={'span'}
          >
            The artwork
          </Typography>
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
            onClick={handleGoStep1}
            component={'span'}
          >
            Edit
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: '12px', mt: '12px' }}>
          <Box
            sx={{
              objectPosition: 'center',
              objectFit: 'contain',
              borderRadius: '16px',
              maxHeight: '80px',
              cursor: 'zoom-in',
              display: 'block',
              width: '120px',
            }}
            onClick={() =>
              openImage(
                (step1Data?.images ? step1Data?.images[0]?.base64URL : undefined) as string,
                (step1Data?.images ? step1Data?.images[0]?.file.name : undefined) as string,
              )
            }
            src={step1Data?.images ? step1Data?.images[0]?.base64URL : undefined}
            component="img"
            loading="lazy"
          />
          <Box sx={{ flexDirection: 'column', display: 'flex' }}>
            <Typography
              sx={{
                fontFamily: 'Libre Caslon Display',
                fontStyle: 'italic',
                fontSize: 22,
              }}
              component={'span'}
            >
              {step1Data?.aboutArtwork?.title}
              <Typography
                sx={{
                  fontFamily: 'Libre Caslon Display',
                  fontStyle: 'normal',
                  fontSize: 22,
                }}
                component={'span'}
              >
                {', '}
                {step1Data?.aboutArtwork?.creationYear}
              </Typography>
            </Typography>
            <Typography
              sx={{
                fontSize: 14,
              }}
              color={NewColors().textSecondary}
            >
              {step1Data?.aboutArtwork?.artistName} &middot; {step1Data?.aboutArtwork?.medium} &middot;{' '}
              {step1Data?.aboutArtwork?.width &&
                step1Data?.aboutArtwork?.height &&
                step1Data?.aboutArtwork?.sizeUnit &&
                step1Data?.aboutArtwork?.width +
                  ' x ' +
                  step1Data?.aboutArtwork?.height +
                  ' ' +
                  (step1Data?.aboutArtwork?.depth ? ' x ' + step1Data?.aboutArtwork?.depth + ' ' : '') +
                  step1Data?.aboutArtwork?.sizeUnit?.toLowerCase()}
            </Typography>
            <Typography
              sx={{
                fontSize: 14,
              }}
              color={NewColors().textSecondary}
            >
              {step1Data?.images?.length === 1
                ? '1 photo'
                : `${step1Data?.images?.length} photos · the first can appear on your certificate`}
            </Typography>
          </Box>
        </Box>
      </Box>
      {ImagePreviewDialog}
    </>
  );
};
