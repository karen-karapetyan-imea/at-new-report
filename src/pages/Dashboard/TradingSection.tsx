import {
  ChartLineUpIcon,
  CheckCircleIcon,
  CrownSimpleIcon,
  TrendUpIcon,
  SparkleIcon,
  UsersIcon,
  InfoIcon,
} from '@phosphor-icons/react';
import { Typography, Button, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';

import { useOrganizationContext } from '/src/Contexts/OrganizationContext';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { BoxShadowStyles, VIEWER } from '/src/constants';
import { NewColors } from '/src/globalStyles/colors';
import { stringCapitalize } from '/src/utils';
import { enterSx } from '/src/common/motion';

type Props = { isActive: boolean; planName?: string };

export const TradingSection = ({ isActive, planName }: Props) => {
  const { isMobile } = useArtyContext();
  const { currentWorkspaceUserRole } = useOrganizationContext();

  const navigate = useNavigate();

  const handelNavigatePayment = () => {
    navigate('/payment');
  };

  const handelNavigateTrading = () => {
    navigate('/trading');
  };

  return (
    <Box
      sx={{
        ...enterSx('fadeUp', { delay: 0.24 }),
        width: isMobile ? '100%' : '50%',
        overflow: 'hidden',
        padding: '12px',
        ...BoxShadowStyles,
        flexDirection: 'column',
        display: 'flex',
      }}
    >
      <Box sx={{ justifyContent: 'space-between', alignItems: 'center', display: 'flex' }}>
        <Box sx={{ alignItems: 'center', display: 'flex', gap: '12px' }}>
          <Box
            sx={{
              backgroundColor: isActive ? NewColors().alternativeColor + 30 : NewColors().borderColor,
              justifyContent: 'center',
              borderRadius: '10px',
              alignItems: 'center',
              display: 'flex',
              height: '32px',
              width: '32px',
            }}
          >
            <CrownSimpleIcon
              color={isActive ? NewColors().alternativeColor : NewColors().textPrimary}
              size={18}
            />
          </Box>
          <Typography
            sx={{
              fontSize: isMobile ? 18 : 20,
              fontWeight: 600,
            }}
          >
            Trading Floor
          </Typography>
        </Box>

        <Box
          sx={{
            backgroundColor: isActive ? NewColors().alternativeColor + 20 : NewColors().borderColor,
            borderRadius: '6px',
            padding: '2px 8px',
          }}
        >
          <Typography
            sx={{
              fontWeight: 500,
              fontSize: 12,
            }}
            color={isActive ? NewColors().alternativeColor : NewColors().textSecondary}
          >
            {isActive ? 'Active' : 'Inactive'}
          </Typography>
        </Box>
      </Box>
      {isActive ? (
        <>
          <Typography
            sx={{
              mt: isMobile ? '12px' : '24px',
              fontSize: isMobile ? 16 : 22,
              fontWeight: 600,
            }}
          >
            {stringCapitalize(planName!)} Plan
          </Typography>
          <Typography
            sx={{
              mb: isMobile ? '16px' : '32px',
              fontWeight: 400,
              fontSize: 12,
            }}
            color={NewColors().textSecondary}
          >
            Billed monthly
          </Typography>

          <Box sx={{ alignItems: 'center', display: 'flex', gap: '12px' }}>
            <CheckCircleIcon color={NewColors().alternativeColor} size={isMobile ? 20 : 24} />
            <Typography
              sx={{
                fontSize: isMobile ? 12 : 14,
                fontWeight: 400,
              }}
            >
              Track up to 5 artworks simultaneously
            </Typography>
          </Box>

          <Box sx={{ mt: isMobile ? '12px' : '16px', alignItems: 'center', display: 'flex', gap: '12px' }}>
            <CheckCircleIcon color={NewColors().alternativeColor} size={isMobile ? 20 : 24} />
            <Typography
              sx={{
                fontSize: isMobile ? 12 : 14,
                fontWeight: 400,
              }}
            >
              Real-time market data & analytics
            </Typography>
          </Box>

          <Box sx={{ mt: isMobile ? '12px' : '16px', alignItems: 'center', display: 'flex', gap: '12px' }}>
            <CheckCircleIcon color={NewColors().alternativeColor} size={isMobile ? 20 : 24} />
            <Typography
              sx={{
                fontSize: isMobile ? 12 : 14,
                fontWeight: 400,
              }}
            >
              Advanced AI-powered insights
            </Typography>
          </Box>

          <Box sx={{ mt: isMobile ? '12px' : '16px', alignItems: 'center', display: 'flex', gap: '12px' }}>
            <CheckCircleIcon color={NewColors().alternativeColor} size={isMobile ? 20 : 24} />
            <Typography
              sx={{
                fontSize: isMobile ? 12 : 14,
                fontWeight: 400,
              }}
            >
              Priority support & dedicated manager
            </Typography>
          </Box>

          <Box
            sx={{
              flexDirection: isMobile ? 'column' : '',
              display: 'flex',
              width: '100%',
              gap: '16px',
              mt: '24px',
            }}
          >
            <Button
              disabled={currentWorkspaceUserRole === VIEWER}
              onClick={handelNavigatePayment}
              variant="contained"
              color="success"
            >
              Upgrade Plan
            </Button>
            <Button
              disabled={currentWorkspaceUserRole === VIEWER}
              onClick={handelNavigatePayment}
              variant="contained"
            >
              Manage Subscription
            </Button>
          </Box>
        </>
      ) : (
        <>
          <Typography
            sx={{
              width: isMobile ? '80%' : '65%',
              mt: isMobile ? '12px' : '24px',
              fontSize: isMobile ? 12 : 14,
              fontWeight: 400,
            }}
            color={NewColors().textSecondary}
          >
            Unlock the full potential of ArtyTraders with Trading Floor access
          </Typography>
          <Box
            sx={{
              border: `1px solid ${NewColors().primary}`,
              backgroundColor: NewColors().primary + 20,
              mt: isMobile ? '12px' : '16px',
              mb: isMobile ? '16px' : '24px',
              alignItems: 'center',
              borderRadius: '10px',
              padding: '12px',
              display: 'flex',
              gap: '8px',
            }}
          >
            <InfoIcon color={NewColors().primary} size={isMobile ? 14 : 20} />
            <Typography
              sx={{
                fontSize: isMobile ? 10 : 14,
                fontWeight: 400,
              }}
            >
              You're missing out on premium features
            </Typography>
          </Box>

          <Box sx={{ alignItems: 'center', display: 'flex', gap: '12px' }}>
            <Box
              sx={{
                backgroundColor: NewColors().blockBackground,
                justifyContent: 'center',
                alignItems: 'center',
                borderRadius: '50%',
                display: 'flex',
                height: '28px',
                width: '28px',
              }}
            >
              <ChartLineUpIcon color={NewColors().textSecondary} size={isMobile ? 18 : 20} />
            </Box>

            <Typography
              sx={{
                fontSize: isMobile ? 12 : 14,
                fontWeight: 400,
              }}
              color={NewColors().textSecondary}
            >
              Real-time artwork tracking
            </Typography>
          </Box>

          <Box sx={{ alignItems: 'center', display: 'flex', gap: '12px', mt: '12px' }}>
            <Box
              sx={{
                backgroundColor: NewColors().blockBackground,
                justifyContent: 'center',
                alignItems: 'center',
                borderRadius: '50%',
                display: 'flex',
                height: '28px',
                width: '28px',
              }}
            >
              <TrendUpIcon color={NewColors().textSecondary} size={isMobile ? 18 : 20} />
            </Box>

            <Typography
              sx={{
                fontSize: isMobile ? 12 : 14,
                fontWeight: 400,
              }}
              color={NewColors().textSecondary}
            >
              Live market analytics
            </Typography>
          </Box>

          <Box sx={{ alignItems: 'center', display: 'flex', gap: '12px', mt: '12px' }}>
            <Box
              sx={{
                backgroundColor: NewColors().blockBackground,
                justifyContent: 'center',
                alignItems: 'center',
                borderRadius: '50%',
                display: 'flex',
                height: '28px',
                width: '28px',
              }}
            >
              <SparkleIcon color={NewColors().textSecondary} size={isMobile ? 18 : 20} />
            </Box>

            <Typography
              sx={{
                fontSize: isMobile ? 12 : 14,
                fontWeight: 400,
              }}
              color={NewColors().textSecondary}
            >
              AI-powered recommendations
            </Typography>
          </Box>

          <Box sx={{ alignItems: 'center', display: 'flex', gap: '12px', mt: '12px' }}>
            <Box
              sx={{
                backgroundColor: NewColors().blockBackground,
                justifyContent: 'center',
                alignItems: 'center',
                borderRadius: '50%',
                display: 'flex',
                height: '28px',
                width: '28px',
              }}
            >
              <UsersIcon color={NewColors().textSecondary} size={isMobile ? 18 : 20} />
            </Box>

            <Typography
              sx={{
                fontSize: isMobile ? 12 : 14,
                fontWeight: 400,
              }}
              color={NewColors().textSecondary}
            >
              Expert consultation
            </Typography>
          </Box>
          <Button
            disabled={currentWorkspaceUserRole === VIEWER}
            sx={{ mt: isMobile ? '16px' : '24px' }}
            onClick={handelNavigateTrading}
            variant="contained"
            color="success"
            size="small"
          >
            Activate Trading Floor
          </Button>
        </>
      )}
    </Box>
  );
};
