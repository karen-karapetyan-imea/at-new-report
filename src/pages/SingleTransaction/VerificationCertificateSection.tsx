import { CircularProgress, Typography, Button, Box } from '@mui/material';
import { EyeIcon } from '@phosphor-icons/react';
import { useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { format } from 'date-fns';
import { useState } from 'react';

import { CertificateModalContent } from './CertificateModalContent';

import { CommonModal } from '/src/common/components/UI-Components/CommonModal';
import { getVerificationCertificate } from '/src/services/verificationService';
import { AlternativeButtonWithBorderStyles } from '/src/constants';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { CertificateExample } from '/src/assets';

type Props = {
  canDownloadCertificate?: boolean;
  verificationPublicId?: string;
  isSalePriceShow?: boolean;
  certVisibility?: string;
  isImageShow?: boolean;
  verifiedAt?: string;
  salePrice?: string;
};

export const VerificationCertificateSection = ({
  verificationPublicId = 'Issued after approval',
  canDownloadCertificate,
  isSalePriceShow,
  certVisibility,
  isImageShow,
  verifiedAt,
  salePrice,
}: Props) => {
  const [openCertificateModal, setOpenCertificateModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [certificateImageUrl, setCertificateImageUrl] = useState<null | string>(null);

  const { isMobile } = useArtyContext();
  const { id } = useParams();

  const handleOpenCertificateModal = async () => {
    try {
      setIsLoading(true);
      const response = await getVerificationCertificate(id as string);

      let base64String = '';
      if (response.data instanceof Blob) {
        const text = await response.data.text();
        const json = JSON.parse(text);
        base64String = json.data;
      } else {
        base64String = response.data.data;
      }

      const imageUrl = `data:image/png;base64,${base64String}`;

      setCertificateImageUrl(imageUrl);
    } catch (error) {
      console.error(error);
      toast.error('Fail');
    } finally {
      setIsLoading(false);
    }
    setOpenCertificateModal(true);
  };

  return (
    <>
      <Box
        sx={{
          flexDirection: 'column',
          padding: '12px',
          display: 'flex',
          height: '100%',
          width: '100%',
          gap: '10px',
        }}
      >
        <Typography
          sx={{
            fontWeight: 500,
            fontSize: 18,
          }}
        >
          Verification certificate
        </Typography>
        <Box
          sx={{
            height: 'max-content',
            borderRadius: '10px',
            overflow: 'hidden',
            display: 'flex',
            lineHeight: 0,
          }}
        >
          <CertificateExample />
        </Box>

        <Box sx={{ justifyContent: 'space-between', alignItems: 'center', display: 'flex', mt: '8px' }}>
          <Typography
            sx={{
              fontSize: isMobile ? 14 : 16,
            }}
            color={NewColors().textSecondary}
          >
            Verification ID
          </Typography>
          <Typography
            sx={{
              fontSize: 16,
            }}
          >
            {verificationPublicId}
          </Typography>
        </Box>

        <Box sx={{ justifyContent: 'space-between', alignItems: 'center', display: 'flex', mt: '8px' }}>
          <Typography
            sx={{
              fontSize: isMobile ? 14 : 16,
            }}
            color={NewColors().textSecondary}
          >
            Issued
          </Typography>
          <Typography
            sx={{
              fontSize: isMobile ? 14 : 16,
            }}
          >
            {verifiedAt ? format(new Date(verifiedAt), 'd MMM yyyy') : 'After approval'}
          </Typography>
        </Box>

        <Box sx={{ justifyContent: 'space-between', alignItems: 'center', display: 'flex', mt: '8px' }}>
          <Typography
            sx={{
              fontSize: isMobile ? 14 : 16,
            }}
            color={NewColors().textSecondary}
          >
            Artwork image
          </Typography>
          <Typography
            sx={{
              fontSize: isMobile ? 14 : 16,
            }}
          >
            {isImageShow ? 'Shown' : 'Not displayed'}
          </Typography>
        </Box>

        <Box sx={{ justifyContent: 'space-between', alignItems: 'center', display: 'flex', mt: '8px' }}>
          <Typography
            sx={{
              fontSize: isMobile ? 14 : 16,
            }}
            color={NewColors().textSecondary}
          >
            Sale price
          </Typography>
          <Typography
            sx={{
              fontSize: isMobile ? 14 : 16,
            }}
          >
            {isSalePriceShow ? salePrice : 'Not displayed'}
          </Typography>
        </Box>

        <Box sx={{ justifyContent: 'space-between', alignItems: 'center', display: 'flex', mt: '8px' }}>
          <Typography
            sx={{
              fontSize: isMobile ? 14 : 16,
            }}
            color={NewColors().textSecondary}
          >
            Page
          </Typography>
          <Typography
            sx={{
              fontSize: isMobile ? 14 : 16,
            }}
          >
            {certVisibility === 'ANYONE_WITH_LINK'
              ? 'Anyone with the link'
              : certVisibility === 'ONLY_ME'
                ? 'Only you'
                : '—'}
          </Typography>
        </Box>

        <Button
          startIcon={isLoading ? <CircularProgress color="inherit" size={20} /> : <EyeIcon size={18} />}
          sx={{ ...AlternativeButtonWithBorderStyles(), mt: 'auto' }}
          onClick={handleOpenCertificateModal}
          disabled={isLoading}
          variant="contained"
          size="small"
        >
          View certificate
        </Button>
      </Box>
      <CommonModal
        modalContent={
          <CertificateModalContent
            setOpenCertificateModal={setOpenCertificateModal}
            canDownloadCertificate={canDownloadCertificate}
            certificateImageUrl={certificateImageUrl}
          />
        }
        setOpenModal={setOpenCertificateModal}
        open={openCertificateModal}
        width="max-content"
        padding="0"
      />
    </>
  );
};
