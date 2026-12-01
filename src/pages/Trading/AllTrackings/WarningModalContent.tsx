import { ArrowRightIcon, WarningIcon } from '@phosphor-icons/react';
import { Typography, Button, Box } from '@mui/material';
import CircleIcon from '@mui/icons-material/Circle';
import { SetStateAction, Dispatch } from 'react';
import { useNavigate } from 'react-router-dom';

import { useOrganizationContext } from '/src/Contexts/OrganizationContext';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';

type Props = { setOpenWarningModal: Dispatch<SetStateAction<boolean>>; artworksCount: number };

export const WarningModalContent = ({ setOpenWarningModal, artworksCount }: Props) => {
  const { userInfo } = useOrganizationContext();
  const { isMobile } = useArtyContext();

  const navigate = useNavigate();

  const handleClosModal = () => {
    setOpenWarningModal(false);
  };

  const handleGoToPayment = () => {
    navigate('/payment');
  };

  return (
    <Box sx={{ flexDirection: 'column', display: 'flex' }}>
      <Box
        sx={{
          borderBottom: `1px solid ${NewColors().borderColor}`,
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '12px',
          display: 'flex',
          width: '100%',
        }}
      >
        <Box sx={{ alignItems: 'center', display: 'flex', gap: '8px' }}>
          <WarningIcon color={NewColors().warning} size={32} />

          <Box sx={{ flexDirection: 'column', display: 'flex' }}>
            <Typography
              sx={{
                fontSize: isMobile ? 16 : 18,
                fontWeight: 600,
              }}
            >
              Cannot Activate Session
            </Typography>
            <Typography
              sx={{
                fontWeight: 400,
                fontSize: 12,
              }}
              color={NewColors().textSecondary}
            >
              Tracking limit reached
            </Typography>
          </Box>
        </Box>
      </Box>

      <Box sx={{ flexDirection: 'column', padding: '12px', display: 'flex' }}>
        <Box
          sx={{
            ...BoxShadowStyles,
            flexDirection: 'column',
            borderRadius: '10px',
            display: 'flex',
            padding: '12px',
            width: '100%',
          }}
        >
          <Typography
            sx={{
              fontWeight: 600,
              fontSize: 14,
            }}
            color={NewColors().alternativeColor}
          >
            Tracking Limit Breakdown
          </Typography>

          <Box
            sx={{
              justifyContent: 'space-between',
              alignItems: 'center',
              display: 'flex',
              mt: '16px',
              mb: '12px',
            }}
          >
            <Typography
              sx={{
                fontWeight: 400,
                fontSize: 14,
              }}
              color={NewColors().textSecondary}
            >
              Current Plan:
            </Typography>
            <Typography
              sx={{
                fontWeight: 600,
                fontSize: 16,
              }}
              color={NewColors().primary}
            >
              {userInfo.subscription.plan_name || 'N/A'}
            </Typography>
          </Box>

          <Box
            sx={{
              justifyContent: 'space-between',
              alignItems: 'center',
              display: 'flex',
              mb: '12px',
            }}
          >
            <Typography
              sx={{
                fontWeight: 400,
                fontSize: 14,
              }}
              color={NewColors().textSecondary}
            >
              Artworks Left
            </Typography>
            <Typography
              sx={{
                fontWeight: 600,
                fontSize: 16,
              }}
            >
              {userInfo.subscription.artwork_left || 'N/A'}
            </Typography>
          </Box>

          <Box
            sx={{
              borderTop: `1px solid ${NewColors().borderColor}`,
              justifyContent: 'space-between',
              alignItems: 'center',
              paddingTop: '12px',
              display: 'flex',
            }}
          >
            <Typography
              sx={{
                fontWeight: 400,
                fontSize: 14,
              }}
              color={NewColors().textSecondary}
            >
              Currently Tracking:
            </Typography>
            <Typography
              sx={{
                fontWeight: 600,
                fontSize: 16,
              }}
              color={NewColors().alternativeColor}
            >
              {artworksCount}
            </Typography>
          </Box>
        </Box>

        <Box
          sx={{
            ...BoxShadowStyles,
            flexDirection: 'column',
            borderRadius: '10px',
            display: 'flex',
            padding: '12px',
            width: '100%',
            mt: '16px',
          }}
        >
          <Typography
            sx={{
              fontWeight: 700,
              fontSize: 14,
            }}
            color={NewColors().alternativeColor}
          >
            What can you do?
          </Typography>

          <Box sx={{ width: 'max-content', alignItems: 'center', display: 'flex', mt: '16px', gap: '8px' }}>
            <CircleIcon sx={{ color: NewColors().primary, fontSize: '10px' }} />
            <Typography
              sx={{
                fontWeight: 400,
                fontSize: 14,
              }}
            >
              Deactivate another session to free up tracking capacity
            </Typography>
          </Box>

          <Box sx={{ width: 'max-content', alignItems: 'center', display: 'flex', gap: '8px', mt: '8px' }}>
            <CircleIcon sx={{ color: NewColors().primary, fontSize: '8px' }} />
            <Typography
              sx={{
                fontWeight: 400,
                fontSize: 14,
              }}
            >
              Upgrade your plan to track more artworks simultaneously
            </Typography>
          </Box>

          <Box sx={{ width: 'max-content', alignItems: 'center', display: 'flex', gap: '8px', mt: '8px' }}>
            <CircleIcon sx={{ color: NewColors().primary, fontSize: '8px' }} />
            <Typography
              sx={{
                fontWeight: 400,
                fontSize: 14,
              }}
            >
              Delete unused sessions you no longer need
            </Typography>
          </Box>
        </Box>
      </Box>

      <Box
        sx={{
          borderTop: `1px solid ${NewColors().borderColor}`,
          justifyContent: 'flex-end',
          alignItems: 'center',
          padding: '12px',
          display: 'flex',
          width: '100%',
          gap: '12px',
        }}
      >
        <Button onClick={handleClosModal} variant="contained" color="secondary" size="small">
          Cancel
        </Button>
        <Button
          endIcon={<ArrowRightIcon weight="bold" size={18} />}
          onClick={handleGoToPayment}
          variant="contained"
          size="small"
        >
          Upgrade Plan
        </Button>
      </Box>
    </Box>
  );
};
