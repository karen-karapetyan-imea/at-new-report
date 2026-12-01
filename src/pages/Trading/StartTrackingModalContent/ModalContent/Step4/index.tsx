import CheckCircleOutlineOutlinedIcon from '@mui/icons-material/CheckCircleOutlineOutlined';
import CircleIcon from '@mui/icons-material/Circle';
import { Typography, Box } from '@mui/material';

import { useModalContentContext } from '../ModalContentContext';

import { useOrganizationContext } from '/src/Contexts/OrganizationContext';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';
import { stringCapitalize } from '/src/utils';

export const Step4 = () => {
  const { selectedArtworksCount, trackingName, trackingType, selectedName } = useModalContentContext();
  const { userInfo } = useOrganizationContext();
  const { isMobile } = useArtyContext();

  return (
    <Box
      sx={{
        flexDirection: 'column',
        alignItems: 'center',
        padding: '12px',
        display: 'flex',
        width: '100%',
      }}
    >
      <Box
        sx={{
          background: NewColors().alternativeColor,
          justifyContent: 'center',
          alignItems: 'center',
          borderRadius: '50%',
          display: 'flex',
          height: '48px',
          width: '48px',
        }}
      >
        <CheckCircleOutlineOutlinedIcon sx={{ fontSize: '32px', color: 'white' }} />
      </Box>
      <Typography
        sx={{
          fontSize: isMobile ? 18 : 20,
          fontWeight: 600,
          mt: '8px',
        }}
      >
        {userInfo.subscription.artwork_left && userInfo.subscription.artwork_left >= selectedArtworksCount
          ? 'Subscription Active!'
          : 'Start Live Tracking'}
      </Typography>
      <Typography
        sx={{
          fontSize: isMobile ? 14 : 16,
          textAlign: 'center',
          fontWeight: 400,
          mb: '12px',
          mt: '6px',
        }}
        color={NewColors().textSecondary}
      >
        {userInfo.subscription.artwork_left && userInfo.subscription.artwork_left >= selectedArtworksCount
          ? 'Your Premium subscription is active and verified.'
          : 'Your session is ready.'}
      </Typography>

      <Box
        sx={{
          backgroundColor: NewColors().cardBackground,
          width: isMobile ? '90%' : '65%',
          padding: '12px',
          ...BoxShadowStyles,
          flexDirection: 'column',
          borderRadius: '10px',
          display: 'flex',
        }}
      >
        <Typography
          sx={{
            fontSize: isMobile ? 12 : 16,
            fontWeight: 600,
          }}
          color={NewColors().primary}
        >
          Session Summary
        </Typography>

        <Box
          sx={{
            justifyContent: 'space-between',
            mt: isMobile ? '8px' : '12px',
            alignItems: 'center',
            display: 'flex',
            mb: '6px',
          }}
        >
          <Typography
            sx={{
              fontSize: isMobile ? 10 : 14,
              fontWeight: 400,
            }}
            color={NewColors().textSecondary}
          >
            Session Name:
          </Typography>
          <Typography
            sx={{
              fontSize: isMobile ? 12 : 16,
              width: 'max-content',
              fontWeight: 500,
            }}
          >
            {trackingName}
          </Typography>
        </Box>

        <Box
          sx={{
            justifyContent: 'space-between',
            alignItems: 'center',
            display: 'flex',
            mb: '6px',
          }}
        >
          <Typography
            sx={{
              fontSize: isMobile ? 10 : 14,
              fontWeight: 400,
            }}
            color={NewColors().textSecondary}
          >
            Tracking Type:
          </Typography>
          <Typography
            sx={{
              fontSize: isMobile ? 12 : 16,
              fontWeight: 500,
            }}
          >
            {stringCapitalize(trackingType)}
          </Typography>
        </Box>

        <Box
          sx={{
            justifyContent: 'space-between',
            alignItems: 'center',
            display: 'flex',
            mb: '6px',
          }}
        >
          <Typography
            sx={{
              fontSize: isMobile ? 10 : 14,
              fontWeight: 400,
            }}
            color={NewColors().textSecondary}
          >
            Target:
          </Typography>
          <Typography
            sx={{
              fontSize: isMobile ? 12 : 16,
              fontWeight: 500,
            }}
          >
            {selectedName}
          </Typography>
        </Box>
      </Box>
      {userInfo.subscription.artwork_left && userInfo.subscription.artwork_left >= selectedArtworksCount ? (
        <Box
          sx={{
            width: 'max-content',
            alignItems: 'center',
            display: 'flex',
            mt: '12px',
            gap: '8px',
          }}
        >
          <CircleIcon sx={{ color: NewColors().alternativeColor, fontSize: '8px' }} />
          <Typography
            sx={{
              fontSize: isMobile ? 12 : 14,
              fontWeight: 600,
            }}
            color={NewColors().alternativeColor}
          >
            Premium Features Enabled
          </Typography>
        </Box>
      ) : null}
    </Box>
  );
};
