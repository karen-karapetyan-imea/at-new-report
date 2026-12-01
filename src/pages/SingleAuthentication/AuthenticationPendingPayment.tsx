import { CreditCardIcon, ShieldIcon, InfoIcon } from '@phosphor-icons/react';
import { Typography, Button, Box } from '@mui/material';
import { format } from 'date-fns';

import { SingleAuthenticationDataType } from './constants';

import { useOrganizationContext } from '/src/Contexts/OrganizationContext';
import { staggerChildrenSx, DURATION, enterSx } from '/src/common/motion';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { BoxShadowStyles, VIEWER } from '/src/constants';
import { NewColors } from '/src/globalStyles/colors';

type Props = { singleAuthenticationData: null | SingleAuthenticationDataType };

export const AuthenticationPendingPayment = ({ singleAuthenticationData }: Props) => {
  const { isMobile } = useArtyContext();
  const { currentWorkspaceUserRole } = useOrganizationContext();

  const handleGoToPay = () => {
    window.location.href = singleAuthenticationData?.checkoutUrl as string;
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
            ...enterSx('pop', { duration: DURATION.pop }),
            backgroundColor: NewColors().primary,
            height: isMobile ? '40px' : '70px',
            width: isMobile ? '40px' : '70px',
            mb: isMobile ? '8px' : '16px',
            justifyContent: 'center',
            alignItems: 'center',
            borderRadius: '50%',
            display: 'flex',
          }}
        >
          <InfoIcon size={isMobile ? 24 : 44} color="white" />
        </Box>
        <Typography
          sx={{
            fontSize: isMobile ? 18 : 30,
            fontWeight: 700,
          }}
        >
          Authentication Request Payment Required
        </Typography>
        <Typography
          sx={{
            fontSize: isMobile ? 10 : 16,
            fontWeight: 400,
          }}
          color={NewColors().alternativeColor}
        >
          Your Authentication Certificate is available Payment Required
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
          padding: '12px',
          ...BoxShadowStyles,
          backgroundColor: NewColors().cardBackground,
          flexDirection: 'column',
          display: 'flex',
          width: '100%',
          gap: '12px',
        }}
      >
        <Typography
          sx={{
            fontWeight: 600,
            fontSize: 16,
          }}
        >
          Payment Required
        </Typography>

        <Box
          sx={{
            border: `1px solid ${NewColors().borderColor}`,
            justifyContent: 'center',
            flexDirection: 'column',
            alignItems: 'center',
            borderRadius: '16px',
            padding: '12px',
            display: 'flex',
            width: '100%',
            gap: '8px',
          }}
        >
          <Typography
            sx={{
              width: isMobile ? '100%' : '90%',
              textAlign: 'center',
              fontWeight: 400,
              fontSize: 14,
            }}
          >
            You will be redirected to our secure payment partner Stripe to complete your transaction.
          </Typography>
          <Box sx={{ alignItems: 'center', display: 'flex', gap: '8px' }}>
            <ShieldIcon color={NewColors().alternativeColor} size={18} />
            <Typography
              sx={{
                fontWeight: 400,
                fontSize: 14,
              }}
              color={NewColors().alternativeColor}
            >
              Secured by Stripe
            </Typography>
          </Box>
        </Box>
        <Box
          sx={{
            border: `1px solid ${NewColors().primary}`,
            backgroundColor: NewColors().primary + 20,
            alignItems: 'center',
            borderRadius: '10px',
            padding: '8px 12px',
            display: 'flex',
            width: '100%',
            gap: '16px',
          }}
        >
          <InfoIcon color={NewColors().primary} size={18} />
          <Typography
            sx={{
              width: 'calc(100% - 28px)',
              fontWeight: 400,
              fontSize: 12,
            }}
          >
            Your payment is secure and encrypted. By proceeding, you agree that verified records are immutable
            and cannot be edited after payment.
          </Typography>
        </Box>

        <Button
          disabled={currentWorkspaceUserRole === VIEWER}
          startIcon={<CreditCardIcon />}
          onClick={handleGoToPay}
          variant="contained"
          size="small"
        >
          Pay ${singleAuthenticationData?.paymentAmountDollars}
        </Button>
      </Box>
    </Box>
  );
};
