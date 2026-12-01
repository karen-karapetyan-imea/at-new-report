import { ImageSquareIcon, LockSimpleIcon, FileTextIcon } from '@phosphor-icons/react';
import { Typography, Box } from '@mui/material';
import { useState } from 'react';
import dayjs from 'dayjs';

import { DocumentsCountModalContent } from './DocumentsCountModalContent';

import { useSingleVerificationContext } from '/src/Contexts/SingleVerificationContext';
import { CommonModal } from '/src/common/components/UI-Components/CommonModal';
import { useImagePreview } from '/src/hooks/useImagePreview';
import { useThemeContext } from '/src/Contexts/ThemeContext';
import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';

export const RightSide = () => {
  const [openDocumentsCountModal, setOpenDocumentsCountModal] = useState(false);

  const { colorMode } = useThemeContext();
  const { ImagePreviewDialog, openImage } = useImagePreview();
  const { step1Data, step2Data, step3Data } = useSingleVerificationContext();

  const handleOpenDocumentsCount = () => {
    setOpenDocumentsCountModal(true);
  };

  return (
    <>
      <Box
        sx={{
          height: 'calc(100% - 142px)',
          flexDirection: 'column',
          padding: '12px',
          display: 'flex',
          width: '100%',
          ...BoxShadowStyles,
          gap: '8px',
        }}
      >
        <Typography
          sx={{
            fontWeight: 500,
            fontSize: 12,
          }}
          color={NewColors().textSecondary}
        >
          THIS VERIFICATION
        </Typography>
        <Box
          sx={{
            background: `repeating-conic-gradient(${colorMode === 'dark' ? NewColors().blockBackground + 50 : NewColors().blockBackground} 0% 25%, ${NewColors().mineBackground} 0% 50%) 50% / 16px 16px`,
            border: `1px solid ${NewColors().borderColor + 80}`,
            justifyContent: 'center',
            flexDirection: 'column',
            alignItems: 'center',
            borderRadius: '16px',
            height: '170px',
            display: 'flex',
            width: '100%',
          }}
        >
          {step1Data?.images && step1Data?.images[0]?.base64URL ? (
            <Box
              sx={{
                objectPosition: 'center',
                objectFit: 'contain',
                borderRadius: '10px',
                maxHeight: '150px',
                cursor: 'zoom-in',
                display: 'block',
                width: '100%',
              }}
              onClick={() => openImage(step1Data?.images[0]?.base64URL, step1Data?.images[0]?.file.name)}
              src={step1Data?.images[0]?.base64URL}
              component="img"
              loading="lazy"
            />
          ) : (
            <>
              <ImageSquareIcon color={NewColors().textSecondary} size={22} />
              <Typography
                sx={{
                  textAlign: 'center',
                  fontWeight: 400,
                  fontSize: 14,
                  mb: '16px',
                  mt: '8px',
                }}
                color={NewColors().textSecondary}
              >
                No photo yet
              </Typography>
            </>
          )}
        </Box>
        <Typography
          sx={{
            fontFamily: 'Libre Caslon Display',
            WebkitBoxOrient: 'vertical',
            textOverflow: 'ellipsis',
            display: '-webkit-box',
            fontStyle: 'italic',
            WebkitLineClamp: 2,
            overflow: 'hidden',
            fontSize: 22,
          }}
          component={'span'}
        >
          {step1Data?.aboutArtwork?.title || 'Untitled'}
          {step1Data?.aboutArtwork?.creationYear && (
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
          )}
        </Typography>
        {!step1Data?.aboutArtwork?.medium &&
        !(
          step1Data?.aboutArtwork?.width &&
          step1Data?.aboutArtwork?.height &&
          step1Data?.aboutArtwork?.sizeUnit
        ) ? (
          <Typography
            sx={{
              fontSize: 14,
            }}
            color={NewColors().textSecondary}
          >
            Artwork details appear here
          </Typography>
        ) : (
          <Typography
            sx={{
              fontSize: 14,
            }}
            color={NewColors().textSecondary}
          >
            {step1Data?.aboutArtwork?.medium}
            {step1Data?.aboutArtwork?.width &&
              step1Data?.aboutArtwork?.height &&
              step1Data?.aboutArtwork?.sizeUnit &&
              `${step1Data?.aboutArtwork?.medium && ' · '}` +
                step1Data?.aboutArtwork?.width +
                ' x ' +
                step1Data?.aboutArtwork?.height +
                ' ' +
                (step1Data?.aboutArtwork?.depth ? ' x ' + step1Data?.aboutArtwork?.depth + ' ' : '') +
                step1Data?.aboutArtwork?.sizeUnit?.toLowerCase()}
          </Typography>
        )}

        <Box sx={{ justifyContent: 'space-between', alignItems: 'center', display: 'flex', mt: '24px' }}>
          <Typography
            sx={{
              fontSize: 14,
            }}
            color={NewColors().textSecondary}
          >
            Sale price
          </Typography>
          <Typography
            sx={{
              fontSize: 14,
            }}
          >
            {step2Data?.price && step2Data?.currency
              ? `${step2Data?.currency + ' ' + step2Data?.price}`
              : 'Step 2'}
          </Typography>
        </Box>
        <Box sx={{ justifyContent: 'space-between', alignItems: 'center', display: 'flex', mt: '8px' }}>
          <Typography
            sx={{
              fontSize: 14,
            }}
            color={NewColors().textSecondary}
          >
            Date of sale
          </Typography>
          <Typography
            sx={{
              fontSize: 14,
            }}
          >
            {step2Data?.saleDate && dayjs(step2Data.saleDate as any).isValid()
              ? dayjs(step2Data.saleDate as any).format('DD MMM YYYY')
              : 'Step 2'}
          </Typography>
        </Box>
        <Box sx={{ justifyContent: 'space-between', alignItems: 'center', display: 'flex', mt: '8px' }}>
          <Typography
            sx={{
              fontSize: 14,
            }}
            color={NewColors().textSecondary}
          >
            Documents
          </Typography>
          <Typography
            sx={{
              fontSize: 14,
            }}
          >
            {step3Data?.paymentRecord?.file && step3Data?.saleRecord?.file
              ? '2 Added'
              : step3Data?.paymentRecord?.file || step3Data?.saleRecord?.file
                ? '1 Added'
                : 'At least one'}
          </Typography>
        </Box>
      </Box>

      <Box sx={{ alignItems: 'center', display: 'flex', gap: '6px', mt: '12px' }}>
        <LockSimpleIcon weight="bold" size={14} />
        <Typography
          sx={{
            fontWeight: 500,
            fontSize: 14,
          }}
        >
          Private until you choose
        </Typography>
      </Box>
      <Typography
        sx={{
          fontWeight: 400,
          fontSize: 14,
          pl: '20px',
        }}
        color={NewColors().textSecondary}
      >
        Buyer details and documents are only seen by our review team. Your photo appears on the certificate
        only if you choose.
      </Typography>

      <Box
        sx={{
          '&:hover': {
            color: NewColors().textPrimary,
          },
          color: NewColors().textSecondary,
          textDecoration: 'underline',
          transition: 'color 0.3s',
          alignItems: 'center',
          width: 'max-content',
          cursor: 'pointer',
          display: 'flex',
          gap: '6px',
          mt: '16px',
        }}
        onClick={handleOpenDocumentsCount}
      >
        <FileTextIcon color={NewColors().textSecondary} size={16} />
        <Typography
          sx={{
            color: 'inherit',
            fontWeight: 600,
            fontSize: 14,
          }}
          component={'span'}
        >
          What documents count?
        </Typography>
      </Box>
      {ImagePreviewDialog}
      <CommonModal
        modalContent={<DocumentsCountModalContent setOpenDocumentsCountModal={setOpenDocumentsCountModal} />}
        setOpenModal={setOpenDocumentsCountModal}
        open={openDocumentsCountModal}
        width="540px"
        padding="0"
      />
    </>
  );
};
