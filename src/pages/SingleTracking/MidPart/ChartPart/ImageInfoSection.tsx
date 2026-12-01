import { Typography, Box } from '@mui/material';

import { FadeInBackgroundImage } from '/src/common/components/UI-Components/FadeInBackgroundImage';
import { useImagePreview } from '/src/hooks/useImagePreview';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';

type Props = {
  trackingSessionCenterData: object;
};

export const ImageInfoSection = ({ trackingSessionCenterData }: Props) => {
  const { isMobile } = useArtyContext();
  const { ImagePreviewDialog, openImage } = useImagePreview();

  const generateColor = (value: string) => {
    if (value === 'Excellent') return NewColors().alternativeColor;
    if (value === 'Good') return NewColors().primary;
    if (value === 'Fair') return NewColors().warning;
    if (value === 'Poor') return NewColors().invalid;
    return NewColors().textPrimary;
  };

  return (
    <>
      <Box sx={{ flexDirection: isMobile ? 'column' : 'row', display: 'flex', width: '100%', gap: '12px' }}>
        <FadeInBackgroundImage
          sx={{
            width: isMobile ? '100%' : '250px',
            borderRadius: '16px',
            cursor: 'zoom-in',
            height: '250px',
          }}
          //  @ts-ignore
          onClick={() => openImage(trackingSessionCenterData?.imageUrl, trackingSessionCenterData?.title)}
          //  @ts-ignore
          src={trackingSessionCenterData?.imageUrl}
        />

        <Box
          sx={{
            width: isMobile ? '100%' : 'calc(100% - 262px)',
            backgroundColor: NewColors().cardBackground,
            height: isMobile ? '' : '250px',
            flexDirection: 'column',
            display: 'flex',
            gap: '12px',
            ...BoxShadowStyles,
            padding: '12px',
          }}
        >
          <Box sx={{ justifyContent: 'space-between', display: 'flex', width: '100%' }}>
            <Box sx={{ flexDirection: 'column', display: 'flex' }}>
              <Typography
                sx={{
                  fontWeight: 400,
                  fontSize: 10,
                }}
                color={NewColors().textSecondary}
              >
                Artwork Title
              </Typography>
              <Typography
                sx={{
                  fontSize: isMobile ? 16 : 20,
                  fontWeight: 600,
                }}
                color={NewColors().alternativeColor}
              >
                {/* @ts-ignore */}
                {trackingSessionCenterData?.title}
              </Typography>
            </Box>
            <Box sx={{ flexDirection: 'column', display: 'flex' }}>
              <Typography
                sx={{
                  fontWeight: 400,
                  fontSize: 10,
                }}
                color={NewColors().textSecondary}
              >
                Today’s Valuation
              </Typography>
              <Typography
                sx={{
                  fontSize: isMobile ? 16 : 32,
                  textAlign: 'right',
                  fontWeight: 600,
                }}
                color={NewColors().alternativeColor}
              >
                {/* @ts-ignore */}
                {trackingSessionCenterData?.currentValuation}
              </Typography>
            </Box>
          </Box>

          <Box sx={{ display: 'flex', gap: '16px', mt: '12px' }}>
            <Box sx={{ flexDirection: 'column', display: 'flex', width: '75%', gap: '12px' }}>
              <Box sx={{ flexDirection: 'column', display: 'flex' }}>
                <Typography
                  sx={{
                    fontWeight: 400,
                    fontSize: 10,
                  }}
                  color={NewColors().textSecondary}
                >
                  Artist
                </Typography>
                <Typography
                  sx={{
                    fontWeight: isMobile ? 500 : 600,
                    fontSize: isMobile ? 10 : 14,
                  }}
                >
                  {/* @ts-ignore */}
                  {trackingSessionCenterData?.artist}
                </Typography>
              </Box>

              <Box sx={{ flexDirection: 'column', display: 'flex' }}>
                <Typography
                  sx={{
                    fontWeight: 400,
                    fontSize: 10,
                  }}
                  color={NewColors().textSecondary}
                >
                  Medium
                </Typography>
                <Typography
                  sx={{
                    fontWeight: isMobile ? 500 : 600,
                    fontSize: isMobile ? 10 : 14,
                  }}
                >
                  {/* @ts-ignore */}
                  {trackingSessionCenterData?.medium}
                </Typography>
              </Box>

              <Box sx={{ flexDirection: 'column', display: 'flex' }}>
                <Typography
                  sx={{
                    fontWeight: 400,
                    fontSize: 10,
                  }}
                  color={NewColors().textSecondary}
                >
                  Style
                </Typography>
                <Typography
                  sx={{
                    fontWeight: isMobile ? 500 : 600,
                    fontSize: isMobile ? 10 : 14,
                  }}
                >
                  {/* @ts-ignore */}
                  {trackingSessionCenterData?.style}
                </Typography>
              </Box>
            </Box>

            <Box sx={{ flexDirection: 'column', display: 'flex', width: '25%', gap: '12px' }}>
              <Box sx={{ flexDirection: 'column', display: 'flex' }}>
                <Typography
                  sx={{
                    textAlign: 'right',
                    fontWeight: 400,
                    fontSize: 10,
                  }}
                  color={NewColors().textSecondary}
                >
                  Year
                </Typography>
                <Typography
                  sx={{
                    fontWeight: isMobile ? 500 : 600,
                    fontSize: isMobile ? 10 : 14,
                    textAlign: 'right',
                  }}
                >
                  {/* @ts-ignore */}
                  {trackingSessionCenterData?.year}
                </Typography>
              </Box>

              <Box sx={{ flexDirection: 'column', display: 'flex' }}>
                <Typography
                  sx={{
                    textAlign: 'right',
                    fontWeight: 400,
                    fontSize: 10,
                  }}
                  color={NewColors().textSecondary}
                >
                  Size
                </Typography>
                <Typography
                  sx={{
                    fontWeight: isMobile ? 500 : 600,
                    fontSize: isMobile ? 10 : 14,
                    textAlign: 'right',
                  }}
                >
                  {/* @ts-ignore */}
                  {trackingSessionCenterData?.size}
                </Typography>
              </Box>

              {/* <Box sx={{ flexDirection: 'column', display: 'flex' }}>
                <Typography color={NewColors().textSecondary} fontWeight={400} fontSize={10}>
                  Location
                </Typography>
                <Typography fontSize={isMobile ? 14 : 16}>
                  {trackingSessionCenterData?.location || '-'}
                </Typography>
              </Box> */}

              <Box sx={{ flexDirection: 'column', display: 'flex' }}>
                <Typography
                  sx={{
                    textAlign: 'right',
                    fontWeight: 400,
                    fontSize: 10,
                  }}
                  color={NewColors().textSecondary}
                >
                  Condition
                </Typography>
                <Typography
                  sx={{
                    fontWeight: isMobile ? 500 : 600,
                    fontSize: isMobile ? 12 : 14,
                    textAlign: 'right',
                  }}
                  //  @ts-ignore
                  color={generateColor(trackingSessionCenterData?.condition)}
                >
                  {/* @ts-ignore */}
                  {trackingSessionCenterData?.condition}
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
      {ImagePreviewDialog}
    </>
  );
};
