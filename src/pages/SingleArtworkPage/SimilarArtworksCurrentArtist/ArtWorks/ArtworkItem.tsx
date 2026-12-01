import { Typography, Tooltip, Button, Box } from '@mui/material';
import { ArrowRightIcon } from '@phosphor-icons/react';
import { useState } from 'react';

import { RequestModalContent } from './RequestModalContent';
import { ArtworkType } from '.';

import { ARTWORK_IMAGE_CLASS, revealItemSx, cardHoverSx, DURATION, cssEase, EASE } from '/src/common/motion';
import { CommonModal } from '/src/common/components/UI-Components/CommonModal';
import { useOrganizationContext } from '/src/Contexts/OrganizationContext';
import { useImagePreview } from '/src/hooks/useImagePreview';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { VIEWER } from '/src/constants';

type Props = { artwork: ArtworkType; index: number };

export const ArtworkItem = ({ artwork, index }: Props) => {
  const [openModal, setOpenModal] = useState(false);
  const { ImagePreviewDialog, openImage } = useImagePreview();

  const { isMobile } = useArtyContext();
  const { currentWorkspaceUserRole } = useOrganizationContext();

  const handleOpenModal = () => {
    setOpenModal(true);
  };

  const generateColor =
    artwork.similarity_score <= 25
      ? NewColors().invalid
      : artwork.similarity_score > 25 && artwork.similarity_score <= 50
        ? NewColors().warning
        : artwork.similarity_score > 50 && artwork.similarity_score < 75
          ? NewColors().primary
          : artwork.similarity_score >= 75 && artwork.similarity_score <= 100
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

          {artwork.similarity_score && (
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
                  color: '#fff',
                  fontSize: 12,
                }}
              >
                Match: {artwork.similarity_score}%
              </Typography>
            </Box>
          )}
        </Box>
        <Box sx={{ flexDirection: 'column', display: 'flex', padding: '16px' }}>
          <Tooltip title={artwork.title || '-'}>
            <Typography
              sx={{
                WebkitBoxOrient: 'vertical',
                textOverflow: 'ellipsis',
                display: '-webkit-box',
                WebkitLineClamp: 2,
                overflow: 'hidden',
                fontWeight: 700,
                height: '42px',
                fontSize: 14,
              }}
            >
              {artwork.title || '-'}
            </Typography>
          </Tooltip>

          <Typography
            sx={{
              borderBottom: `1px solid ${generateColor}`,
              paddingBottom: '6px',
              fontSize: 12,
              mb: '8px',
            }}
            color={NewColors().textSecondary}
          >
            {artwork.medium || '-'}
          </Typography>

          <Box
            sx={{ justifyContent: 'space-between', alignItems: 'center', display: 'flex', marginY: '8px' }}
          >
            <Typography
              sx={{
                fontWeight: 700,
                fontSize: 10,
              }}
              color={NewColors().textSecondary}
            >
              Size
            </Typography>
            <Typography
              sx={{
                fontWeight: isMobile ? 500 : 700,
                fontSize: isMobile ? 12 : 14,
              }}
            >
              {artwork.size || '-'}
            </Typography>
          </Box>

          <Box sx={{ justifyContent: 'space-between', alignItems: 'center', display: 'flex', mb: '8px' }}>
            <Typography
              sx={{
                fontWeight: 700,
                fontSize: 10,
              }}
              color={NewColors().textSecondary}
            >
              Sale Price
            </Typography>
            <Typography
              sx={{
                fontWeight: isMobile ? 500 : 700,
                fontSize: isMobile ? 12 : 14,
              }}
            >
              {artwork.price || '-'}
            </Typography>
          </Box>

          <Box sx={{ justifyContent: 'space-between', alignItems: 'center', display: 'flex', mb: '8px' }}>
            <Typography
              sx={{
                fontWeight: 700,
                fontSize: 10,
              }}
              color={NewColors().textSecondary}
            >
              Year
            </Typography>
            <Typography
              sx={{
                fontWeight: isMobile ? 500 : 700,
                fontSize: isMobile ? 12 : 14,
              }}
            >
              {artwork.year || '-'}
            </Typography>
          </Box>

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
