import { ArrowSquareOutIcon, ArrowLineDownIcon, FileArrowDownIcon } from '@phosphor-icons/react';
import { CircularProgress, Typography, Button, Box } from '@mui/material';
import { toast } from 'react-toastify';
import { format } from 'date-fns';
import { useState } from 'react';

import { SingleAuthenticationDataType } from './constants';

import { downloadAuthenticationCertificate } from '/src/services/authenticationsService';
import { staggerChildrenSx, celebrateSx } from '/src/common/motion';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';

type Props = { singleAuthenticationData: null | SingleAuthenticationDataType };

export const AuthenticationApproved = ({ singleAuthenticationData }: Props) => {
  const { isMobile } = useArtyContext();

  const [isLoading, setIsLoading] = useState(false);

  const handleGoToCertificate = () => {
    window.open(singleAuthenticationData?.certificateS3Url, '_blank', 'noreferrer');
  };

  const handleDownloadCertificate = async () => {
    setIsLoading(true);
    try {
      const response = await downloadAuthenticationCertificate(singleAuthenticationData?.id as string);

      const blob = new Blob([response.data], {
        type: 'application/pdf',
      });

      const url = window.URL.createObjectURL(blob);

      const link = document.createElement('a');
      link.href = url;

      link.download = `authentication-${singleAuthenticationData?.id}.pdf`;

      document.body.appendChild(link);
      link.click();

      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Download failed:', error);
      toast.error('Fail');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Box
      sx={{
        ...staggerChildrenSx('fadeUp', 0.1),
        flexDirection: 'column',
        alignItems: 'center',
        display: 'flex',
        gap: '12px',
      }}
    >
      <Box
        sx={{
          backgroundColor: NewColors().cardBackground,
          ...BoxShadowStyles,
          flexDirection: 'column',
          alignItems: 'center',
          padding: '12px',
          display: 'flex',
          width: '100%',
          mt: '8px',
        }}
      >
        <Box
          sx={{
            ...celebrateSx(NewColors().alternativeColor),
            backgroundColor: NewColors().alternativeColor,
            height: isMobile ? '40px' : '70px',
            width: isMobile ? '40px' : '70px',
            mb: isMobile ? '8px' : '16px',
            justifyContent: 'center',
            alignItems: 'center',
            borderRadius: '50%',
            display: 'flex',
          }}
        >
          <FileArrowDownIcon size={isMobile ? 24 : 44} color="white" />
        </Box>
        <Typography
          sx={{
            fontSize: isMobile ? 18 : 30,
            fontWeight: 700,
          }}
        >
          Authentication Ready
        </Typography>
        <Typography
          sx={{
            fontSize: isMobile ? 10 : 16,
            fontWeight: 400,
          }}
          color={NewColors().alternativeColor}
        >
          Your Authentication Certificate is available for viewing
        </Typography>
      </Box>

      <Box
        sx={{
          backgroundColor: NewColors().cardBackground,
          ...BoxShadowStyles,
          justifyContent: 'center',
          flexDirection: 'column',
          alignItems: 'center',
          display: 'flex',
          width: '100%',
        }}
      >
        <Box
          sx={{
            flexDirection: 'column',
            alignItems: 'center',
            display: 'flex',
            width: '100%',
            mt: '8px',
          }}
        >
          <Typography
            sx={{
              textAlign: 'right',
              fontWeight: 400,
              fontSize: 12,
            }}
            color={NewColors().textSecondary}
          >
            Service
          </Typography>
          <Typography
            sx={{
              fontSize: isMobile ? 12 : 16,
              textAlign: 'right',
              fontWeight: 600,
            }}
          >
            {singleAuthenticationData?.service}
          </Typography>
        </Box>
        <Box
          sx={{
            padding: isMobile ? '12px ' : '12px ',
            width: isMobile ? '100%' : '50%',
            gap: isMobile ? '12px' : '24px',
            justifyContent: 'center',
            display: 'flex',
          }}
        >
          <Box sx={{ flexDirection: 'column', display: 'flex', width: '100%', gap: '16px' }}>
            <Box sx={{ flexDirection: 'column', display: 'flex', width: '100%' }}>
              <Typography
                sx={{
                  textAlign: 'right',
                  fontWeight: 400,
                  fontSize: 12,
                }}
                color={NewColors().textSecondary}
              >
                Request ID
              </Typography>
              <Typography
                sx={{
                  fontSize: isMobile ? 12 : 16,
                  textAlign: 'right',
                  fontWeight: 600,
                }}
              >
                {singleAuthenticationData?.id}
              </Typography>
            </Box>
            <Box sx={{ flexDirection: 'column', display: 'flex', width: '100%' }}>
              <Typography
                sx={{
                  textAlign: 'right',
                  fontWeight: 400,
                  fontSize: 12,
                }}
                color={NewColors().textSecondary}
              >
                SUBMITTED DATE
              </Typography>
              <Typography
                sx={{
                  fontSize: isMobile ? 12 : 16,
                  textAlign: 'right',
                  fontWeight: 600,
                }}
              >
                {/* @ts-ignore */}
                {format(new Date(singleAuthenticationData?.createdAt), 'MMMM dd, yyyy')}
              </Typography>
            </Box>
          </Box>

          <Box sx={{ flexDirection: 'column', display: 'flex', width: '100%', gap: '16px' }}>
            <Box sx={{ flexDirection: 'column', display: 'flex', width: '100%' }}>
              <Typography
                sx={{
                  fontWeight: 400,
                  fontSize: 12,
                }}
                color={NewColors().textSecondary}
              >
                ARTIST
              </Typography>
              <Typography
                sx={{
                  fontSize: isMobile ? 12 : 16,
                  fontWeight: 600,
                }}
              >
                {singleAuthenticationData?.artistName}
              </Typography>
            </Box>
            <Box sx={{ flexDirection: 'column', display: 'flex', width: '100%' }}>
              <Typography
                sx={{
                  fontWeight: 400,
                  fontSize: 12,
                }}
                color={NewColors().textSecondary}
              >
                ARTWORK
              </Typography>
              <Typography
                sx={{
                  fontSize: isMobile ? 12 : 16,
                  fontWeight: 600,
                }}
              >
                {singleAuthenticationData?.artworkTitle}
              </Typography>
            </Box>
          </Box>
        </Box>
      </Box>

      <Box
        sx={{
          backgroundColor: NewColors().cardBackground,
          justifyContent: 'center',
          alignItems: 'center',
          display: 'flex',
          padding: '12px',
          width: '100%',
          ...BoxShadowStyles,
        }}
      >
        <Box sx={{ flexDirection: 'column', display: 'flex' }}>
          <Button
            startIcon={<ArrowSquareOutIcon />}
            onClick={handleGoToCertificate}
            variant="contained"
            color="success"
            size="small"
          >
            View Certificate
          </Button>

          <Typography
            sx={{
              marginBottom: '24px',
              textAlign: 'center',
              fontWeight: 400,
              fontSize: 10,
            }}
            color={NewColors().textSecondary}
          >
            The certificate will open in a new tab. You can download and share it as needed.
          </Typography>

          <Button
            startIcon={isLoading ? <CircularProgress color="inherit" size={14} /> : <ArrowLineDownIcon />}
            onClick={handleDownloadCertificate}
            disabled={isLoading}
            variant="contained"
            size="small"
          >
            Download Certificate
          </Button>
        </Box>
      </Box>
    </Box>
  );
};
