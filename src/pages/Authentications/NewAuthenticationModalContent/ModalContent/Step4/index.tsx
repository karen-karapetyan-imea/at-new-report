import { CheckIcon } from '@phosphor-icons/react';
import { Typography, Box } from '@mui/material';

import { staggerChildrenSx, celebrateSx } from '/src/common/motion';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';

export const Step4 = () => {
  const { isMobile } = useArtyContext();

  return (
    <Box sx={{ flexDirection: 'column', padding: '12px', display: 'flex' }}>
      <Box
        sx={{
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
          <CheckIcon size={isMobile ? 24 : 44} color="white" />
        </Box>
        <Typography
          sx={{
            fontSize: isMobile ? 18 : 30,
            fontWeight: 700,
          }}
        >
          Request Submitted Successfully
        </Typography>
        <Typography
          sx={{
            fontSize: isMobile ? 10 : 16,
            textAlign: 'center',
            fontWeight: 400,
          }}
          color={NewColors().textSecondary}
        >
          An ArtyTraders specialist will contact you to finalize scope, pricing, and logistics when
          applicable.
        </Typography>
      </Box>

      <Box
        sx={{
          backgroundColor: NewColors().cardBackground,
          ...BoxShadowStyles,
          ...staggerChildrenSx('fadeUp', 0.12),
          flexDirection: 'column',
          display: 'flex',
          padding: '12px',
          width: '100%',
          gap: '6px',
        }}
      >
        <Typography
          sx={{
            fontWeight: 500,
            fontSize: 16,
          }}
        >
          What to expect:
        </Typography>
        <Box sx={{ alignItems: 'center', display: 'flex', gap: '6px', mt: '8px' }}>
          <Box
            sx={{
              backgroundColor: NewColors().alternativeColor,
              justifyContent: 'center',
              alignItems: 'center',
              borderRadius: '50%',
              display: 'flex',
              padding: '4px',
              height: '24px',
              width: '24px',
            }}
          >
            <Typography
              sx={{
                fontWeight: 400,
                fontSize: 12,
              }}
            >
              1
            </Typography>
          </Box>
          <Typography
            sx={{
              width: 'calc(100% - 36px)',
              fontWeight: 400,
              fontSize: 14,
            }}
            color={NewColors().textSecondary}
          >
            You'll receive a confirmation email.
          </Typography>
        </Box>

        <Box sx={{ alignItems: 'center', display: 'flex', gap: '6px', mt: '8px' }}>
          <Box
            sx={{
              backgroundColor: NewColors().primary,
              justifyContent: 'center',
              alignItems: 'center',
              borderRadius: '50%',
              display: 'flex',
              padding: '4px',
              height: '24px',
              width: '24px',
            }}
          >
            <Typography
              sx={{
                fontWeight: 400,
                fontSize: 12,
              }}
            >
              2
            </Typography>
          </Box>
          <Typography
            sx={{
              width: 'calc(100% - 36px)',
              fontWeight: 400,
              fontSize: 14,
            }}
            color={NewColors().textSecondary}
          >
            A specialist will review your submission and contact you within 24–48 hours.
          </Typography>
        </Box>

        <Box sx={{ alignItems: 'center', display: 'flex', gap: '6px', mt: '8px' }}>
          <Box
            sx={{
              backgroundColor: '#00d3f3',
              justifyContent: 'center',
              alignItems: 'center',
              borderRadius: '50%',
              display: 'flex',
              padding: '4px',
              height: '24px',
              width: '24px',
            }}
          >
            <Typography
              sx={{
                fontWeight: 400,
                fontSize: 12,
              }}
            >
              3
            </Typography>
          </Box>
          <Typography
            sx={{
              width: 'calc(100% - 36px)',
              fontWeight: 400,
              fontSize: 14,
            }}
            color={NewColors().textSecondary}
          >
            Authentication updates and results are delivered through your ArtyTraders dashboard.
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};
