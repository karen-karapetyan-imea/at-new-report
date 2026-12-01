import { Typography, Button, Box } from '@mui/material';
import { TrendUpIcon } from '@phosphor-icons/react';
import { useNavigate } from 'react-router-dom';

import { ValuationItemType } from '../../constants';

import { FadeInBackgroundImage } from '/src/common/components/UI-Components/FadeInBackgroundImage';
import { AnimatedNumber, cardHoverSx } from '/src/common/motion';
import { useImagePreview } from '/src/hooks/useImagePreview';
import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';

type Props = {
  valuation: ValuationItemType;
};

export const ValuationsCard = ({ valuation }: Props) => {
  const navigate = useNavigate();

  const { ImagePreviewDialog, openImage } = useImagePreview();

  const handleGoToCollectionPage = () => {
    navigate(`/artworks/artwork/${valuation.artworkId}`);
  };

  return (
    <>
      <Box
        sx={{
          ...BoxShadowStyles,
          ...cardHoverSx(),
          backgroundColor: NewColors().cardBackground,
          flexDirection: 'column',
          overflow: 'hidden',
          display: 'flex',
          height: '100%',
          width: '100%',
        }}
      >
        <FadeInBackgroundImage
          onClick={() => openImage(valuation.s3Url, valuation.artworkTitle)}
          sx={{ cursor: 'zoom-in', height: '200px' }}
          src={valuation.s3Url}
        />
        <Box sx={{ flexDirection: 'column', padding: '12px', display: 'flex', gap: '8px' }}>
          <Box>
            <Typography
              sx={{
                fontWeight: 600,
                fontSize: 16,
              }}
            >
              {valuation.artworkTitle}
            </Typography>
            <Typography
              sx={{
                fontWeight: 400,
                fontSize: 14,
              }}
              color={NewColors().textSecondary}
            >
              {valuation.artist.name}
            </Typography>
          </Box>

          <Typography
            sx={{
              fontWeight: 700,
              fontSize: 16,
            }}
            color={NewColors().alternativeColor}
          >
            <Typography
              sx={{
                fontWeight: 400,
                fontSize: 12,
              }}
              color={NewColors().textSecondary}
              component={'span'}
            >
              Estimated Price:{' '}
            </Typography>
            $<AnimatedNumber value={Number(valuation.price) || 0} />
          </Typography>

          <Button
            startIcon={<TrendUpIcon size={18} />}
            onClick={handleGoToCollectionPage}
            variant="contained"
            size="small"
          >
            Open
          </Button>
        </Box>
      </Box>
      {ImagePreviewDialog}
    </>
  );
};
