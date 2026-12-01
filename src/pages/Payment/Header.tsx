import { Typography, Tooltip, Box } from '@mui/material';
import InfoIcon from '@mui/icons-material/Info';

import { useOrganizationContext } from '/src/Contexts/OrganizationContext';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';

export const Header = () => {
  const { isMobile } = useArtyContext();
  const { userInfo } = useOrganizationContext();

  return (
    <Box
      sx={{
        alignItems: isMobile ? 'flex-start' : 'center',
        justifyContent: 'space-between',
        display: 'flex',
      }}
    >
      <Box sx={{ flexDirection: 'column', display: 'flex' }}>
        <Typography
          sx={{
            fontWeight: isMobile ? 600 : 700,
            fontSize: isMobile ? 16 : 20,
          }}
        >
          Payment & Billing
        </Typography>
        <Typography
          sx={{
            fontSize: isMobile ? 8 : 12,
          }}
          color={NewColors().textSecondary}
        >
          Manage your credits, subscriptions, and payment methods
        </Typography>
      </Box>
      <Box sx={{ flexDirection: 'column', display: 'flex' }}>
        <Typography
          sx={{
            fontSize: isMobile ? 16 : 20,
            textAlign: 'right',
            fontWeight: 500,
          }}
          component={'span'}
        >
          Current Balance:{' '}
          <Typography
            sx={{
              fontWeight: isMobile ? 600 : 700,
              fontSize: isMobile ? 18 : 20,
            }}
            color={NewColors().alternativeColor}
            component={'span'}
          >
            {' '}
            {userInfo.credits || 0}
          </Typography>
        </Typography>
        <Box sx={{ justifyContent: 'flex-end', alignItems: 'center', display: 'flex', gap: '4px' }}>
          <Typography
            sx={{
              fontSize: isMobile ? 10 : 12,
            }}
            color={NewColors().textSecondary}
          >
            Credits Available
          </Typography>
          <Tooltip
            title={
              <Typography
                sx={{
                  fontSize: 10,
                }}
                color={NewColors().textSecondary}
              >
                About Credits - Credits are used to unlock premium features like artwork valuations, market
                intelligence reports, and exclusive analysis tools.
              </Typography>
            }
            slotProps={{
              tooltip: {
                sx: {
                  border: `1px solid ${NewColors().primary}`,
                  bgcolor: NewColors().primary + 20,
                  maxWidth: isMobile ? 400 : 800,
                },
              },
            }}
            placement="bottom-start"
          >
            <InfoIcon sx={{ fontSize: isMobile ? '12px' : '14px', cursor: 'pointer' }} color="primary" />
          </Tooltip>
        </Box>
      </Box>
    </Box>
  );
};
