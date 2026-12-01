import CircleIcon from '@mui/icons-material/Circle';
import { TrendUpIcon } from '@phosphor-icons/react';
import { Typography, Box } from '@mui/material';

import { TrackingSessionTopDataType } from '../constants';

import { staggerChildrenSx, growXSx, pulseSx } from '/src/common/motion';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';

type Props = { trackingSessionTopData: null | TrackingSessionTopDataType };

export const TopPart = ({ trackingSessionTopData }: Props) => {
  const { isMobile } = useArtyContext();

  return (
    <Box
      sx={{
        flexDirection: 'column',
        padding: '12px',
        display: 'flex',
        width: '100%',
        ...BoxShadowStyles,
        gap: '12px',
      }}
    >
      <Box sx={{ justifyContent: 'space-between', alignItems: 'center', display: 'flex' }}>
        <Typography
          sx={{
            fontWeight: 500,
            fontSize: 16,
          }}
        >
          Smart Market Insights
        </Typography>
        <Box
          sx={{
            backgroundColor: NewColors().alternativeColor + 20,
            justifyContent: 'center',
            alignItems: 'center',
            borderRadius: '8px',
            padding: '0px 8px',
            display: 'flex',
            height: '24px',
            gap: '4px',
          }}
        >
          <Box sx={{ ...pulseSx(NewColors().alternativeColor), borderRadius: '50%', display: 'flex' }}>
            <CircleIcon sx={{ color: NewColors().alternativeColor, fontSize: '6px' }} />
          </Box>
          <Typography
            sx={{
              fontWeight: 400,
              fontSize: 8,
            }}
            color={NewColors().alternativeColor}
          >
            Live
          </Typography>
        </Box>
      </Box>

      <Box
        sx={{
          ...staggerChildrenSx('scaleIn', 0.09),
          flexWrap: isMobile ? 'wrap' : '',
          alignItems: 'center',
          display: 'flex',
          width: '100%',
          gap: '12px',
        }}
      >
        <Box
          sx={{
            backgroundColor: NewColors().alternativeColor + 20,
            width: isMobile ? '48%' : '25%',
            flexDirection: 'column',
            borderRadius: '16px',
            display: 'flex',
            padding: '12px',
            height: '141px',
            gap: '4px',
          }}
        >
          <Typography
            sx={{
              fontWeight: 400,
              fontSize: 12,
            }}
            color={NewColors().textSecondary}
          >
            AMI
          </Typography>
          <Typography
            sx={{
              fontWeight: 700,
              fontSize: 20,
            }}
            color={NewColors().alternativeColor}
          >
            {trackingSessionTopData?.ami}
          </Typography>
          <Typography
            sx={{
              fontWeight: 400,
              fontSize: 10,
            }}
            color={NewColors().textSecondary}
          >
            Artist Market Index
          </Typography>
          <Box
            sx={{
              alignItems: 'center',
              display: 'flex',
              gap: '4px',
            }}
          >
            <CircleIcon sx={{ color: NewColors().alternativeColor, fontSize: '8px' }} />
            <Typography
              sx={{
                fontWeight: 400,
                fontSize: 10,
              }}
              color={NewColors().alternativeColor}
            >
              {trackingSessionTopData?.amiLabel}
            </Typography>
          </Box>
          <Box
            sx={{
              backgroundColor: NewColors().alternativeColor + 40,
              position: 'relative',
              borderRadius: '4px',
              width: '100%',
              height: '6px',
              mt: '8px',
            }}
          >
            <Box
              sx={{
                ...growXSx(),
                backgroundColor: NewColors().alternativeColor,
                width: `${trackingSessionTopData?.ami}%`,
                animationDelay: '0.3s',
                position: 'absolute',
                borderRadius: '4px',
                height: '6px',
              }}
            />
          </Box>
        </Box>

        <Box
          sx={{
            backgroundColor: NewColors().secondary + 20,
            width: isMobile ? '48%' : '25%',
            flexDirection: 'column',
            borderRadius: '16px',
            padding: '12px',
            display: 'flex',
            height: '141px',
            gap: '4px',
          }}
        >
          <Typography
            sx={{
              fontWeight: 400,
              fontSize: 12,
            }}
            color={NewColors().textSecondary}
          >
            Liquidity
          </Typography>
          <Typography
            sx={{
              fontWeight: 700,
              fontSize: 20,
            }}
            color={NewColors().textPrimary}
          >
            {trackingSessionTopData?.marketLiquidity}
          </Typography>
          <Typography
            sx={{
              fontWeight: 400,
              fontSize: 10,
            }}
            color={NewColors().textSecondary}
          >
            Market Depth
          </Typography>
          <Box
            sx={{
              alignItems: 'center',
              display: 'flex',
              gap: '4px',
            }}
          >
            <CircleIcon sx={{ color: NewColors().textSecondary, fontSize: '8px' }} />
            <Typography
              sx={{
                fontWeight: 400,
                fontSize: 10,
              }}
              color={NewColors().textSecondary}
            >
              Time to transact
            </Typography>
          </Box>
          <Box
            sx={{
              width: '100%',
              height: '6px',
              mt: '8px',
            }}
          />
        </Box>

        <Box
          sx={{
            backgroundColor: NewColors().primary + 20,
            width: isMobile ? '48%' : '25%',
            flexDirection: 'column',
            borderRadius: '16px',
            padding: '12px',
            display: 'flex',
            height: '141px',
            gap: '4px',
          }}
        >
          <Typography
            sx={{
              fontWeight: 400,
              fontSize: 12,
            }}
            color={NewColors().textSecondary}
          >
            Risk
          </Typography>
          <Typography
            sx={{
              fontWeight: 700,
              fontSize: 20,
            }}
            color={NewColors().primary}
          >
            {trackingSessionTopData?.marketRisk}
          </Typography>
          <Typography
            sx={{
              fontWeight: 400,
              fontSize: 10,
            }}
            color={NewColors().textSecondary}
          >
            Market Volatility
          </Typography>
          <Box
            sx={{
              alignItems: 'center',
              display: 'flex',
              gap: '4px',
            }}
          >
            <CircleIcon sx={{ color: NewColors().primary, fontSize: '8px' }} />
            <Typography
              sx={{
                fontWeight: 400,
                fontSize: 10,
              }}
              color={NewColors().textSecondary}
            >
              Price stability
            </Typography>
          </Box>
          <Box
            sx={{
              width: '100%',
              height: '6px',
              mt: '8px',
            }}
          />
        </Box>

        <Box
          sx={{
            backgroundColor: NewColors().alternativeColor + 20,
            width: isMobile ? '48%' : '25%',
            flexDirection: 'column',
            borderRadius: '16px',
            display: 'flex',
            padding: '12px',
            height: '141px',
            gap: '4px',
          }}
        >
          <Typography
            sx={{
              fontWeight: 400,
              fontSize: 12,
            }}
            color={NewColors().textSecondary}
          >
            Momentum
          </Typography>
          <Box sx={{ alignItems: 'center', display: 'flex', gap: '6px' }}>
            <TrendUpIcon color={NewColors().alternativeColor} size={22} />
            <Typography
              sx={{
                fontWeight: 700,
                fontSize: 20,
              }}
              color={NewColors().alternativeColor}
            >
              {trackingSessionTopData?.momentum}
            </Typography>
          </Box>
          <Typography
            sx={{
              fontWeight: 400,
              fontSize: 10,
            }}
            color={NewColors().textSecondary}
          >
            Price Movement
          </Typography>
          <Box
            sx={{
              alignItems: 'center',
              display: 'flex',
              gap: '4px',
            }}
          >
            <CircleIcon sx={{ color: NewColors().alternativeColor, fontSize: '8px' }} />
            <Typography
              sx={{
                fontWeight: 400,
                fontSize: 10,
              }}
              color={NewColors().textSecondary}
            >
              Bullish trend
            </Typography>
          </Box>
          <Box
            sx={{
              width: '100%',
              height: '6px',
              mt: '8px',
            }}
          />
        </Box>
      </Box>
    </Box>
  );
};
