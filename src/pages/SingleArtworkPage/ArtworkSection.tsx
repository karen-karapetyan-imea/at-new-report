import { Typography, Box } from '@mui/material';

import { FadeInBackgroundImage } from '/src/common/components/UI-Components/FadeInBackgroundImage';
import { useSingleArtworkContext } from '/src/Contexts/SingleArtworkContext';
import { useImagePreview } from '/src/hooks/useImagePreview';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { staggerChildrenSx } from '/src/common/motion';
import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';

export const ArtworkSection = () => {
  const { singleArtworkData } = useSingleArtworkContext();
  const { isMobile } = useArtyContext();
  const { ImagePreviewDialog, openImage } = useImagePreview();

  return (
    <>
      <Box
        sx={{
          ...staggerChildrenSx('fadeUp', 0.12),
          flexDirection: isMobile ? 'column' : 'row',
          display: 'flex',
          width: '100%',
          gap: '16px',
        }}
      >
        <Box
          sx={{
            backgroundColor: NewColors().mineBackground,
            padding: isMobile ? '12px' : '24px',
            width: isMobile ? '100%' : '50%',
            justifyContent: 'center',
            alignItems: 'center',
            display: 'flex',
            height: '320px',
            ...BoxShadowStyles,
          }}
        >
          <FadeInBackgroundImage
            sx={{ borderRadius: '16px', cursor: 'zoom-in', height: '100%', width: '100%' }}
            onClick={() => openImage(singleArtworkData.s3Url, singleArtworkData.title)}
            src={singleArtworkData.s3Url}
          />
        </Box>

        <Box
          sx={{
            backgroundColor: NewColors().mineBackground,
            ...BoxShadowStyles,
            padding: isMobile ? '12px' : '24px',
            width: isMobile ? '100%' : '50%',
            display: 'flex',
            gap: '12px',
          }}
        >
          <Box
            sx={{
              ...staggerChildrenSx('slideRight', 0.1),
              flexDirection: 'column',
              display: 'flex',
              width: '50%',
              gap: '24px',
            }}
          >
            <Box
              sx={{
                flexDirection: 'column',
                display: 'flex',
              }}
            >
              <Typography
                sx={{
                  fontWeight: 500,
                  fontSize: 12,
                }}
                color={NewColors().textSecondary}
              >
                Artist
              </Typography>
              <Typography
                sx={{
                  fontSize: isMobile ? 14 : 20,
                  fontWeight: 600,
                }}
              >
                {singleArtworkData.artist.name}
              </Typography>
            </Box>

            <Box
              sx={{
                flexDirection: 'column',
                display: 'flex',
              }}
            >
              <Typography
                sx={{
                  fontWeight: 500,
                  fontSize: 12,
                }}
                color={NewColors().primary}
              >
                Title
              </Typography>
              <Typography
                sx={{
                  fontSize: isMobile ? 16 : 24,
                  fontWeight: 600,
                }}
              >
                "{singleArtworkData.title}"
              </Typography>
            </Box>

            <Box
              sx={{
                flexDirection: 'column',
                display: 'flex',
              }}
            >
              <Typography
                sx={{
                  fontWeight: 500,
                  fontSize: 12,
                }}
                color={NewColors().textSecondary}
              >
                Dimensions
              </Typography>
              <Typography
                sx={{
                  fontSize: isMobile ? 14 : 20,
                  fontWeight: 600,
                }}
              >
                {singleArtworkData.size} {singleArtworkData.sizeUnit.toLowerCase()}
              </Typography>
            </Box>
          </Box>

          <Box
            sx={{ gap: isMobile ? '48px' : '16px', flexDirection: 'column', display: 'flex', width: '50%' }}
          >
            <Box
              sx={{
                flexDirection: 'column',
                display: 'flex',
              }}
            >
              <Typography
                sx={{
                  fontWeight: 500,
                  fontSize: 12,
                }}
                color={NewColors().textSecondary}
              >
                Year
              </Typography>
              <Typography
                sx={{
                  fontSize: isMobile ? 14 : 20,
                  fontWeight: 600,
                }}
              >
                {singleArtworkData.year || '-'}
              </Typography>
            </Box>
          </Box>
        </Box>
      </Box>
      {ImagePreviewDialog}
    </>
  );
};
