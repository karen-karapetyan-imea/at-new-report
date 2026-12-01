import { Typography, Tooltip, Button, Box } from '@mui/material';
import { ArrowRightIcon } from '@phosphor-icons/react';
import { useState } from 'react';

import { RequestModalContent } from './RequestModalContent';
import { ArtworkDataType } from '../ChartSection';

import { ARTWORK_IMAGE_CLASS, revealItemSx, cardHoverSx, DURATION, cssEase, EASE } from '/src/common/motion';
import { CommonModal } from '/src/common/components/UI-Components/CommonModal';
import { useOrganizationContext } from '/src/Contexts/OrganizationContext';
import { useImagePreview } from '/src/hooks/useImagePreview';
import { NewColors } from '/src/globalStyles/colors';
import { formatNumber } from '/src/utils';
import { VIEWER } from '/src/constants';

type Props = { artwork: ArtworkDataType; index: number };

export const ArtworkItem = ({ artwork, index }: Props) => {
  const [openModal, setOpenModal] = useState(false);

  const { ImagePreviewDialog, openImage } = useImagePreview();

  const { currentWorkspaceUserRole } = useOrganizationContext();

  const handleOpenModal = () => {
    setOpenModal(true);
  };

  const generateColor =
    artwork.match_percentage <= 25
      ? NewColors().invalid
      : artwork.match_percentage > 25 && artwork.match_percentage <= 50
        ? NewColors().warning
        : artwork.match_percentage > 50 && artwork.match_percentage < 75
          ? NewColors().primary
          : artwork.match_percentage >= 75 && artwork.match_percentage <= 100
            ? NewColors().alternativeColor
            : '';
  return (
    <>
      <Box
        sx={{
          boxShadow: `0px 0px 10px 0px ${generateColor + 30 || NewColors().borderColor}`,
          border: `1px solid ${generateColor || NewColors().borderColor}`,
          backgroundColor: NewColors().cardBackground,
          ...cardHoverSx(),
          ...revealItemSx(index),
          borderRadius: '16px',
          overflow: 'hidden',
          width: '100%',
        }}
      >
        <Box
          sx={{
            backgroundColor: NewColors().blockBackground,
            position: 'relative',
            overflow: 'hidden',
            height: '250px',
            width: '100%',
          }}
        >
          <Box
            sx={{
              transition: `transform ${DURATION.card}s ${cssEase(EASE.out)}`,
              objectPosition: 'center',
              objectFit: 'contain',
              cursor: 'zoom-in',
              display: 'block',
              height: '100%',
              width: '100%',
            }}
            onClick={() => openImage(artwork.s3_image_url, artwork.title)}
            className={ARTWORK_IMAGE_CLASS}
            src={artwork.s3_image_url}
            component="img"
            loading="lazy"
          />

          <Box
            sx={{
              WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 50%)',
              maskImage: 'linear-gradient(to bottom, transparent 0%, black 50%)',
              backdropFilter: 'blur(3px)',
              alignItems: 'flex-end',
              position: 'absolute',
              display: 'flex',
              height: '44px',
              bottom: 0,
              right: 0,
              left: 0,
            }}
          />

          {artwork.match_percentage && (
            <Box
              sx={{
                backgroundColor: generateColor,
                position: 'absolute',
                borderRadius: '10px',
                padding: '4px 8px',
                right: '12px',
                top: '12px',
              }}
            >
              <Typography
                sx={{
                  fontWeight: 400,
                  fontSize: 12,
                }}
                color="white"
              >
                Match: {artwork.match_percentage}%
              </Typography>
            </Box>
          )}
        </Box>

        <Box sx={{ flexDirection: 'column', display: 'flex', padding: '12px', gap: '6px' }}>
          <Tooltip title={artwork.title || '-'}>
            <Typography
              sx={{
                WebkitBoxOrient: 'vertical',
                textOverflow: 'ellipsis',
                display: '-webkit-box',
                WebkitLineClamp: 2,
                overflow: 'hidden',
                fontWeight: 600,
                height: '42px',
                fontSize: 14,
              }}
            >
              {artwork.title}
            </Typography>
          </Tooltip>

          <Box sx={{ height: '18px' }}>
            <Typography
              sx={{
                fontSize: 12,
              }}
              color={NewColors().textSecondary}
            >
              {artwork.year}
            </Typography>
          </Box>
          <Typography
            sx={{
              fontWeight: 600,
              fontSize: 12,
            }}
            color={NewColors().textSecondary}
          >
            by {artwork.artist_name}
          </Typography>

          <Typography
            sx={{
              fontWeight: 700,
              fontSize: 16,
            }}
          >
            ${formatNumber(artwork.price)}
          </Typography>
          <Button
            endIcon={<ArrowRightIcon weight="bold" size={16} />}
            sx={{ backgroundColor: generateColor, mt: '12px' }}
            disabled={currentWorkspaceUserRole === VIEWER}
            onClick={handleOpenModal}
            variant="contained"
            color="secondary"
          >
            Acquire Artwork
          </Button>
        </Box>
      </Box>

      <CommonModal
        modalContent={<RequestModalContent setOpenModal={setOpenModal} artwork={artwork} />}
        setOpenModal={setOpenModal}
        open={openModal}
        padding="12px"
        width="650px"
      />
      {ImagePreviewDialog}
    </>
  );
};
