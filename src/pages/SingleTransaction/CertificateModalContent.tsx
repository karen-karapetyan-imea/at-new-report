import { ArrowLineDownIcon, ImageBrokenIcon } from '@phosphor-icons/react';
import { CircularProgress, Typography, Button, Box } from '@mui/material';
import { useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useState } from 'react';

import { downloadVerificationCertificate } from '/src/services/verificationService';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';

type Props = {
  setOpenCertificateModal: React.Dispatch<React.SetStateAction<boolean>>;
  canDownloadCertificate: boolean | undefined;
  certificateImageUrl: null | string;
};

export const CertificateModalContent = ({
  setOpenCertificateModal,
  canDownloadCertificate,
  certificateImageUrl,
}: Props) => {
  const [isLoading, setIsLoading] = useState(false);

  const { id } = useParams();
  const { isMobile } = useArtyContext();

  const handleCloseModal = () => {
    setOpenCertificateModal(false);
  };

  const handleDownloadCertificate = async () => {
    setIsLoading(true);

    try {
      const response = await downloadVerificationCertificate(id as string);
      const blob = new Blob([response.data], {
        type: 'application/pdf',
      });

      const url = window.URL.createObjectURL(blob);

      const link = document.createElement('a');
      link.href = url;
      link.download = `authentication-${id}.pdf`;

      document.body.appendChild(link);
      link.click();

      link.remove();
      window.URL.revokeObjectURL(url);
      handleCloseModal();
    } catch (error) {
      console.error('Download failed:', error);
      toast.error('Failed to download certificate');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Box sx={{ flexDirection: 'column', display: 'flex', padding: '12px' }}>
      <Typography
        sx={{
          fontSize: 12,
        }}
        color={NewColors().textSecondary}
      >
        Issued
      </Typography>
      <Typography
        sx={{
          fontFamily: 'Libre Caslon Display',
          fontWeight: 400,
          fontSize: 36,
        }}
      >
        Verification certificate
      </Typography>

      {certificateImageUrl ? (
        <img
          style={{
            height: isMobile ? '270px' : '500px',
            objectFit: 'contain',
          }}
          src={certificateImageUrl}
          alt="preview"
        />
      ) : (
        <Box
          sx={{
            backgroundColor: NewColors().blockBackground,
            justifyContent: 'center',
            borderRadius: '10px',
            alignItems: 'center',
            height: '400px',
            display: 'flex',
            width: '650px',
          }}
        >
          <ImageBrokenIcon color={NewColors().primary} size={64} />
        </Box>
      )}

      <Typography
        sx={{
          marginY: '6px',
          fontSize: 14,
        }}
        color={NewColors().textSecondary}
      >
        Example certificate from the prototype, not a valid record.
      </Typography>

      <Box
        sx={{
          borderTop: `1px solid ${NewColors().borderColor}`,
          justifyContent: 'flex-end',
          display: 'flex',
          gap: '12px',
          pt: '12px',
        }}
      >
        <Button onClick={handleCloseModal} variant="contained" color="secondary">
          Close
        </Button>
        {canDownloadCertificate && (
          <Button
            startIcon={isLoading ? <CircularProgress color="inherit" size={14} /> : <ArrowLineDownIcon />}
            onClick={handleDownloadCertificate}
            disabled={isLoading}
            variant="contained"
            size="small"
          >
            Download PDF
          </Button>
        )}
      </Box>
    </Box>
  );
};
