import CheckCircleOutlineOutlinedIcon from '@mui/icons-material/CheckCircleOutlineOutlined';
import { TrendUpIcon } from '@phosphor-icons/react';
import { Typography, Box } from '@mui/material';

import { CollectionItemType } from '../Collections/constants';

import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';
import { formatNumber } from '/src/utils';

type Props = { singleCollection: CollectionItemType | null };

export const ContentHeader = ({ singleCollection }: Props) => {
  const { isMobile } = useArtyContext();

  return (
    <Box sx={{ flexDirection: 'column', padding: '12px', display: 'flex' }}>
      <Box
        sx={{
          flexDirection: 'column',
          mb: '12px',
          ...BoxShadowStyles,
          backgroundColor: NewColors().cardBackground,
          padding: isMobile ? '12px' : '12px 24px',
          display: 'flex',
          gap: '6px',
        }}
      >
        <Typography
          sx={{
            fontSize: isMobile ? 14 : 18,
            fontWeight: 500,
          }}
        >
          Performance Metrics
        </Typography>
        <Box sx={{ flexWrap: isMobile ? 'wrap' : '', display: 'flex' }}>
          <Box sx={{ width: isMobile ? '50%' : '25%', flexDirection: 'column', display: 'flex', gap: '4px' }}>
            <Typography
              sx={{
                fontSize: isMobile ? 12 : 14,
                fontWeight: 400,
              }}
              color={NewColors().textSecondary}
            >
              Total Value
            </Typography>
            <Typography
              sx={{
                fontSize: isMobile ? 18 : 22,
                fontWeight: 600,
                height: '45px',
              }}
              color={NewColors().primary}
            >
              ${singleCollection?.value ? formatNumber(singleCollection?.value.toFixed(2)) : 0}
            </Typography>
          </Box>

          <Box
            sx={{
              paddingLeft: isMobile ? '24px' : '',
              width: isMobile ? '50%' : '25%',
              flexDirection: 'column',
              display: 'flex',
              gap: '4px',
            }}
          >
            <Typography
              sx={{
                fontSize: isMobile ? 12 : 14,
                fontWeight: 400,
              }}
              color={NewColors().textSecondary}
            >
              Artworks
            </Typography>
            <Typography
              sx={{
                fontSize: isMobile ? 18 : 22,
                fontWeight: 600,
                height: '45px',
              }}
              color={NewColors().primary}
            >
              {singleCollection?.artworksCount || 0}
            </Typography>
          </Box>

          <Box
            sx={{
              width: isMobile ? '50%' : '25%',
              flexDirection: 'column',
              display: 'flex',
              gap: '4px',
            }}
          >
            <Typography
              sx={{
                fontSize: isMobile ? 12 : 14,
                fontWeight: 400,
              }}
              color={NewColors().textSecondary}
            >
              24h Change
            </Typography>
            <Typography
              sx={{
                fontSize: isMobile ? 18 : 22,
                fontWeight: 600,
                height: '45px',
              }}
              color={NewColors().primary}
            >
              <TrendUpIcon color={NewColors().primary} weight="bold" size={28} /> {'0%'}
            </Typography>
          </Box>

          <Box
            sx={{
              paddingLeft: isMobile ? '24px' : '',
              width: isMobile ? '50%' : '25%',
              flexDirection: 'column',
              display: 'flex',
              gap: '4px',
            }}
          >
            <Typography
              sx={{
                fontSize: isMobile ? 12 : 14,
                fontWeight: 400,
              }}
              color={NewColors().textSecondary}
            >
              Avg per Artwork
            </Typography>
            <Typography
              sx={{
                fontSize: isMobile ? 18 : 22,
                fontWeight: 600,
                height: '45px',
              }}
              color={NewColors().primary}
            >
              $
              {singleCollection?.avgPerArtwork ? formatNumber(singleCollection?.avgPerArtwork.toFixed(2)) : 0}
            </Typography>
          </Box>
        </Box>
      </Box>

      <Box
        sx={{
          padding: isMobile ? '12px' : '12px 24px',
          flexDirection: 'column',
          ...BoxShadowStyles,
          backgroundColor: NewColors().cardBackground,
          display: 'flex',
          gap: '6px',
        }}
      >
        <Box sx={{ justifyContent: 'space-between', alignItems: 'center', display: 'flex' }}>
          <Typography
            sx={{
              fontSize: isMobile ? 14 : 18,
              fontWeight: 500,
            }}
          >
            Evaluation Status
          </Typography>
          {(
            (100 * singleCollection!.evaluatedCount) /
            (singleCollection!.evaluatedCount + singleCollection!.notEvaluatedCount)
          ).toFixed(0) === '100' && (
            <Box
              sx={{
                border: `1px solid ${NewColors().alternativeColor}`,
                backgroundColor: NewColors().alternativeColor + 20,
                alignItems: 'center',
                borderRadius: '12px',
                padding: '4px 8px',
                display: 'flex',
                gap: '8px',
              }}
            >
              <CheckCircleOutlineOutlinedIcon
                sx={{ color: NewColors().alternativeColor, fontSize: '12px' }}
              />
              <Typography
                sx={{
                  fontWeight: 600,
                  fontSize: 12,
                }}
                color={NewColors().alternativeColor}
              >
                All artworks evaluated
              </Typography>
            </Box>
          )}
        </Box>
        <Box sx={{ display: 'flex' }}>
          <Box sx={{ width: isMobile ? '25%' : '33%', flexDirection: 'column', display: 'flex', gap: '4px' }}>
            <Typography
              sx={{
                fontSize: isMobile ? 12 : 14,
                fontWeight: 400,
              }}
              color={NewColors().textSecondary}
            >
              Evaluated
            </Typography>
            <Typography
              sx={{
                height: isMobile ? '32px' : '36px',
                fontSize: isMobile ? 18 : 22,
                fontWeight: 700,
              }}
              color={NewColors().primary}
            >
              {singleCollection?.evaluatedCount || 0}
            </Typography>
          </Box>

          <Box sx={{ width: isMobile ? '35%' : '33%', flexDirection: 'column', display: 'flex', gap: '4px' }}>
            <Typography
              sx={{
                fontSize: isMobile ? 12 : 14,
                fontWeight: 400,
              }}
              color={NewColors().textSecondary}
            >
              Not Evaluated
            </Typography>
            <Typography
              sx={{
                height: isMobile ? '32px' : '36px',
                fontSize: isMobile ? 18 : 22,
                fontWeight: 700,
              }}
              color={NewColors().primary}
            >
              {singleCollection?.notEvaluatedCount || 0}
            </Typography>
            <Typography
              sx={{
                fontSize: isMobile ? 10 : 14,
                fontWeight: 400,
              }}
              color={NewColors().textSecondary}
            >
              Pending evaluation
            </Typography>
          </Box>

          <Box
            sx={{
              width: isMobile ? '40%' : '33%',
              gap: isMobile ? '6px' : '4px',
              flexDirection: 'column',
              display: 'flex',
            }}
          >
            <Typography
              sx={{
                fontSize: isMobile ? 12 : 14,
                fontWeight: 400,
              }}
              color={NewColors().textSecondary}
            >
              Evaluation Rate
            </Typography>
            <Typography
              sx={{
                height: isMobile ? '32px' : '45px',
                fontSize: isMobile ? 18 : 22,
                fontWeight: 700,
              }}
              color={NewColors().primary}
            >
              {isNaN(
                (100 * singleCollection!.evaluatedCount) /
                  (singleCollection!.evaluatedCount + singleCollection!.notEvaluatedCount),
              )
                ? 0
                : (
                    (100 * singleCollection!.evaluatedCount) /
                    (singleCollection!.evaluatedCount + singleCollection!.notEvaluatedCount)
                  ).toFixed(0)}
              %
            </Typography>
            <Box
              sx={{
                backgroundColor: NewColors().primary + 20,
                position: 'relative',
                borderRadius: '4px',
                width: '100%',
                height: '6px',
              }}
            >
              <Box
                sx={{
                  width: `calc(100% / ${singleCollection!.notEvaluatedCount + singleCollection!.evaluatedCount} * ${singleCollection!.evaluatedCount})`,
                  backgroundColor: NewColors().primary,
                  position: 'absolute',
                  borderRadius: '4px',
                  height: '6px',
                }}
              />
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};
