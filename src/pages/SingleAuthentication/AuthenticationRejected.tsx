import { XCircleIcon } from '@phosphor-icons/react';
import { Typography, Box } from '@mui/material';
import { format } from 'date-fns';

import { SingleAuthenticationDataType } from './constants';

import { staggerChildrenSx, failSx } from '/src/common/motion';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';

type Props = { singleAuthenticationData: null | SingleAuthenticationDataType };

export const AuthenticationRejected = ({ singleAuthenticationData }: Props) => {
  const { isMobile } = useArtyContext();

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
            ...failSx(),
            backgroundColor: NewColors().invalid,
            height: isMobile ? '40px' : '70px',
            width: isMobile ? '40px' : '70px',
            mb: isMobile ? '8px' : '16px',
            justifyContent: 'center',
            alignItems: 'center',
            borderRadius: '50%',
            display: 'flex',
          }}
        >
          <XCircleIcon size={isMobile ? 24 : 44} color="white" />
        </Box>
        <Typography
          sx={{
            fontSize: isMobile ? 18 : 30,
            fontWeight: 700,
          }}
        >
          Authentication Request Rejected
        </Typography>
        <Typography
          sx={{
            fontSize: isMobile ? 10 : 16,
            fontWeight: 400,
          }}
          color={NewColors().alternativeColor}
        >
          Your Authentication was not approved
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
          width: '100%',
          ...BoxShadowStyles,
          flexDirection: 'column',
          padding: '12px',
          display: 'flex',
        }}
      >
        <Typography
          sx={{
            fontSize: isMobile ? 14 : 20,
            fontWeight: 700,
          }}
        >
          Reason for Rejection
        </Typography>
        <Typography
          sx={{
            fontSize: isMobile ? 12 : 14,
            fontWeight: 400,
          }}
          color={NewColors().textSecondary}
        >
          {singleAuthenticationData?.rejectionReason}
        </Typography>
      </Box>
    </Box>
  );
};
