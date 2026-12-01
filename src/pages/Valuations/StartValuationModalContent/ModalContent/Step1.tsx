import {
  ShuffleAngularIcon,
  CalendarDotsIcon,
  QuestionIcon,
  SparkleIcon,
  TrendUpIcon,
  CheckIcon,
} from '@phosphor-icons/react';
import { Typography, Box } from '@mui/material';

import { useArtyContext } from '/src/Contexts/ArtyContext';
import { ScrollBarStylesGenerator } from '/src/utils';
import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';

export const Step1 = () => {
  const { isMobile } = useArtyContext();

  return (
    <Box
      sx={{
        flexDirection: 'column',
        alignItems: 'center',
        padding: '12px',
        display: 'flex',
        ...ScrollBarStylesGenerator(isMobile ? '450px' : '516px', '', '8px'),
      }}
    >
      <SparkleIcon color={NewColors().textSecondary} weight="fill" size={32} />
      <Typography
        sx={{
          fontSize: isMobile ? 16 : 18,
          fontWeight: 600,
          mt: '12px',
        }}
        color={NewColors().primary}
      >
        Instant Artwork Valuation
      </Typography>
      <Typography
        sx={{
          fontSize: isMobile ? 10 : 14,
          textAlign: 'center',
          fontWeight: 400,
          width: '80%',
        }}
        color={NewColors().textSecondary}
      >
        Get expert-level artwork valuations powered by AI and market intelligence. Understand the true value
        of your art with institutional-grade analysis.
      </Typography>
      <Box
        sx={{
          flexDirection: isMobile ? 'column' : 'row',
          mt: isMobile ? '12px' : '24px',
          display: 'flex',
          width: '100%',
          gap: '12px',
        }}
      >
        <Box
          sx={{
            width: isMobile ? '100%' : '50%',
            flexDirection: 'column',
            display: 'flex',
            padding: '12px',
            gap: '6px',
            ...BoxShadowStyles,
          }}
        >
          <Box sx={{ alignItems: 'center', display: 'flex', gap: '8px' }}>
            <ShuffleAngularIcon color={NewColors().textSecondary} size={isMobile ? 16 : 18} />
            <Typography
              sx={{
                fontSize: isMobile ? 14 : 16,
                fontWeight: 600,
              }}
            >
              Market Intelligence
            </Typography>
          </Box>
          <Typography
            sx={{
              fontSize: isMobile ? 10 : 14,
              fontWeight: 400,
            }}
            color={NewColors().textSecondary}
          >
            AI-powered analysis of largest comparable sales database and market trends
          </Typography>
        </Box>

        <Box
          sx={{
            width: isMobile ? '100%' : '50%',
            flexDirection: 'column',
            display: 'flex',
            padding: '12px',
            gap: '6px',
            ...BoxShadowStyles,
          }}
        >
          <Box sx={{ alignItems: 'center', display: 'flex', gap: '8px' }}>
            <CheckIcon color={NewColors().textSecondary} size={isMobile ? 16 : 18} />
            <Typography
              sx={{
                fontSize: isMobile ? 14 : 16,
                fontWeight: 600,
              }}
            >
              Price Prediction
            </Typography>
          </Box>
          <Typography
            sx={{
              fontSize: isMobile ? 10 : 14,
              fontWeight: 400,
            }}
            color={NewColors().textSecondary}
          >
            Get predicted prices with minimum, optimal, and maximum scenarios.
          </Typography>
        </Box>
      </Box>

      <Box
        sx={{
          flexDirection: isMobile ? 'column' : 'row',
          display: 'flex',
          width: '100%',
          gap: '12px',
          mt: '12px',
        }}
      >
        <Box
          sx={{
            width: isMobile ? '100%' : '50%',
            flexDirection: 'column',
            display: 'flex',
            padding: '12px',
            gap: '6px',
            ...BoxShadowStyles,
          }}
        >
          <Box sx={{ alignItems: 'center', display: 'flex', gap: '8px' }}>
            <TrendUpIcon color={NewColors().textSecondary} size={isMobile ? 16 : 18} />
            <Typography
              sx={{
                fontSize: isMobile ? 14 : 16,
                fontWeight: 600,
              }}
            >
              Price Insights
            </Typography>
          </Box>
          <Typography
            sx={{
              fontSize: isMobile ? 10 : 14,
              fontWeight: 400,
            }}
            color={NewColors().textSecondary}
          >
            Historical data and predictive value forecasting
          </Typography>
        </Box>

        <Box
          sx={{
            width: isMobile ? '100%' : '50%',
            flexDirection: 'column',
            display: 'flex',
            padding: '12px',
            gap: '6px',
            ...BoxShadowStyles,
          }}
        >
          <Box sx={{ alignItems: 'center', display: 'flex', gap: '8px' }}>
            <CalendarDotsIcon color={NewColors().textSecondary} size={isMobile ? 16 : 18} />
            <Typography
              sx={{
                fontSize: isMobile ? 14 : 16,
                fontWeight: 600,
              }}
            >
              Detailed Reports
            </Typography>
          </Box>
          <Typography
            sx={{
              fontSize: isMobile ? 10 : 14,
              fontWeight: 400,
            }}
            color={NewColors().textSecondary}
          >
            Comprehensive documentation and certificate generation
          </Typography>
        </Box>
      </Box>

      <Box
        sx={{
          border: `1px solid ${NewColors().primary}`,
          backgroundColor: NewColors().primary + 10,
          flexDirection: 'column',
          borderRadius: '16px',
          padding: '12px',
          display: 'flex',
          width: '100%',
          mt: '24px',
          gap: '6px',
        }}
      >
        <Box sx={{ alignItems: 'center', display: 'flex', gap: '6px', mt: '4px' }}>
          <QuestionIcon color={NewColors().textSecondary} size={16} />
          <Typography
            sx={{
              fontWeight: 600,
              fontSize: 14,
            }}
          >
            How It Works
          </Typography>
        </Box>
        <Typography
          sx={{
            fontWeight: 400,
            fontSize: 12,
          }}
          color={NewColors().textSecondary}
        >
          1. Historical data and predictive value forecasting
        </Typography>
        <Typography
          sx={{
            fontWeight: 400,
            fontSize: 12,
          }}
          color={NewColors().textSecondary}
        >
          2. Select or upload your artwork
        </Typography>
        <Typography
          sx={{
            fontWeight: 400,
            fontSize: 12,
          }}
          color={NewColors().textSecondary}
        >
          3. Receive your comprehensive valuation report
        </Typography>
      </Box>
    </Box>
  );
};
