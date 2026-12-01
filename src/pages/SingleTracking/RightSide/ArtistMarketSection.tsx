import {
  CircularProgress,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Accordion,
  Tooltip,
  Box,
} from '@mui/material';
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';
import { ChartLineUpIcon, BookOpenIcon } from '@phosphor-icons/react';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import CircleIcon from '@mui/icons-material/Circle';
import { useState } from 'react';

import { TrackingSessionRightSideDataType, InstitutionalResearchDataType } from '../constants';

import { useArtyContext } from '/src/Contexts/ArtyContext';
import { ScrollBarStylesGenerator } from '/src/utils';
import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';

type Props = {
  trackingSessionRightSideData: null | TrackingSessionRightSideDataType;
  institutionalResearch: InstitutionalResearchDataType | undefined;
};

export const ArtistMarketSection = ({ trackingSessionRightSideData, institutionalResearch }: Props) => {
  const [expanded, setExpanded] = useState<false | string>('panel0');

  const { isMobile } = useArtyContext();

  const handleChange = (panel: string) => (event: React.SyntheticEvent, isExpanded: boolean) => {
    setExpanded(isExpanded ? panel : false);
  };

  const generateContent = (marketStatus: string) => {
    switch (marketStatus) {
      case 'Active':
        return (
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
            <CircleIcon sx={{ color: NewColors().alternativeColor, fontSize: '6px' }} />
            <Typography
              sx={{
                fontWeight: 400,
                fontSize: 8,
              }}
              color={NewColors().alternativeColor}
            >
              Status: Active
            </Typography>
          </Box>
        );
      case 'Inactive':
        return (
          <Box
            sx={{
              backgroundColor: NewColors().textSecondary + 20,
              justifyContent: 'center',
              alignItems: 'center',
              borderRadius: '8px',
              padding: '0px 8px',
              display: 'flex',
              height: '24px',
              gap: '4px',
            }}
          >
            <CircleIcon sx={{ color: NewColors().textSecondary, fontSize: '6px' }} />
            <Typography
              sx={{
                fontWeight: 400,
                fontSize: 8,
              }}
              color={NewColors().textSecondary}
            >
              Status: Inactive
            </Typography>
          </Box>
        );
      case 'Moderate':
        return (
          <Box
            sx={{
              backgroundColor: NewColors().primary + 20,
              justifyContent: 'center',
              alignItems: 'center',
              borderRadius: '8px',
              padding: '0px 8px',
              display: 'flex',
              height: '24px',
              gap: '4px',
            }}
          >
            <CircleIcon sx={{ color: NewColors().primary, fontSize: '6px' }} />
            <Typography
              sx={{
                fontWeight: 400,
                fontSize: 8,
              }}
              color={NewColors().primary}
            >
              Status: Moderate
            </Typography>
          </Box>
        );

      default:
        return null;
    }
  };

  return (
    <Box
      sx={{
        flexDirection: 'column',
        padding: '12px',
        display: 'flex',
        height: '100%',
        width: '100%',
        gap: '12px',
      }}
    >
      <Box sx={{ justifyContent: 'space-between', alignItems: 'center', display: 'flex', width: '100%' }}>
        <Box sx={{ alignItems: 'center', display: 'flex', gap: '6px' }}>
          <ChartLineUpIcon color={NewColors().alternativeColor} size={18} />
          <Typography
            sx={{
              fontWeight: 500,
              fontSize: 16,
            }}
          >
            Artist Market Analysis
          </Typography>
        </Box>
        {generateContent(trackingSessionRightSideData?.marketStatus as string)}
      </Box>

      <Box
        sx={{
          ...BoxShadowStyles,
          backgroundColor: NewColors().cardBackground,
          padding: '12px',
          width: '100%',
        }}
      >
        <Typography
          sx={{
            fontWeight: 500,
            fontSize: 18,
          }}
        >
          {trackingSessionRightSideData?.artist}
        </Typography>
        <Typography
          sx={{
            fontWeight: 400,
            fontSize: 14,
            mt: '4px',
            mb: '8px',
          }}
          color={NewColors().textSecondary}
        >
          {trackingSessionRightSideData?.deathYear
            ? `${trackingSessionRightSideData?.birthYear}-${trackingSessionRightSideData?.deathYear}`
            : `b. ${trackingSessionRightSideData?.birthYear}`}
        </Typography>
        <Box
          sx={{
            borderBottom: `1px solid ${NewColors().borderColor}`,
            flexWrap: 'wrap',
            display: 'flex',
            gap: '6px',
            pb: '16px',
            mb: '8px',
          }}
        >
          {trackingSessionRightSideData?.artisticStyles.map((style) => {
            return (
              <Box
                sx={{ background: NewColors().primary + 20, borderRadius: '8px', padding: '4px 8px' }}
                key={style}
              >
                <Typography
                  sx={{
                    fontWeight: 400,
                    fontSize: 12,
                  }}
                  color={NewColors().primary}
                >
                  {style}
                </Typography>
              </Box>
            );
          })}
        </Box>

        <Box sx={{ justifyContent: 'space-between', alignItems: 'center', display: 'flex' }}>
          <Typography
            sx={{
              fontWeight: 400,
              fontSize: 12,
            }}
            color={NewColors().textSecondary}
          >
            Record Sale
          </Typography>
          <Box sx={{ flexDirection: 'column', display: 'flex' }}>
            <Typography
              sx={{
                fontWeight: 600,
                fontSize: 18,
              }}
              color={NewColors().alternativeColor}
            >
              {trackingSessionRightSideData?.recordSale || '-'}
            </Typography>
            <Typography
              sx={{
                fontWeight: 400,
                fontSize: 12,
              }}
              color={NewColors().textSecondary}
            >
              {trackingSessionRightSideData?.recordSaleTitle || ''}
            </Typography>
          </Box>
        </Box>
      </Box>

      <Box sx={{ display: 'flex', width: '100%', gap: '12px' }}>
        <Box
          sx={{
            flexDirection: 'column',
            ...BoxShadowStyles,
            backgroundColor: NewColors().cardBackground,
            display: 'flex',
            padding: '12px',
            height: '78px',
            width: '50%',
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
            Market Cap
          </Typography>
          <Typography
            sx={{
              fontWeight: 700,
              fontSize: 20,
            }}
          >
            {trackingSessionRightSideData?.marketCap || '-'}
          </Typography>
        </Box>
        <Box
          sx={{
            ...BoxShadowStyles,
            backgroundColor: NewColors().cardBackground,
            flexDirection: 'column',
            display: 'flex',
            padding: '12px',
            height: '78px',
            width: '50%',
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
            Transactions (12M)
          </Typography>
          <Typography
            sx={{
              fontWeight: 700,
              fontSize: 20,
            }}
          >
            {trackingSessionRightSideData?.transactions12m || '-'}
          </Typography>
        </Box>
      </Box>

      <Box sx={{ display: 'flex', width: '100%', gap: '12px' }}>
        <Box
          sx={{
            backgroundColor: NewColors().secondary + 20,
            flexDirection: 'column',
            borderRadius: '16px',
            alignItems: 'center',
            display: 'flex',
            padding: '12px',
            width: '50%',
            gap: '4px',
          }}
        >
          <Typography
            sx={{
              textAlign: 'left',
              fontWeight: 400,
              width: '100%',
              fontSize: 12,
            }}
            color={NewColors().textSecondary}
          >
            Market Strength
          </Typography>
          <Box
            sx={{
              display: 'inline-flex',
              position: 'relative',
            }}
          >
            <CircularProgress
              sx={{
                color: NewColors().borderColor,
              }}
              variant="determinate"
              thickness={4}
              value={100}
              size={80}
            />
            <CircularProgress
              sx={{
                color: NewColors().alternativeColor,
                position: 'absolute',
                left: 0,
              }}
              value={trackingSessionRightSideData?.marketStrengthScore || 0}
              variant="determinate"
              thickness={4}
              size={80}
            />
            <Box
              sx={{
                justifyContent: 'center',
                flexDirection: 'column',
                position: 'absolute',
                alignItems: 'center',
                display: 'flex',
                bottom: 0,
                right: 0,
                left: 0,
                top: 0,
              }}
            >
              <Typography
                sx={{
                  fontWeight: 700,
                  fontSize: 14,
                }}
              >
                {trackingSessionRightSideData?.marketStrengthScore}/100
              </Typography>
            </Box>
          </Box>
          <Typography
            sx={{
              fontWeight: 400,
              fontSize: 10,
            }}
            color={NewColors().textSecondary}
          >
            {trackingSessionRightSideData?.marketStrengthLabel}
          </Typography>
        </Box>

        <Box
          sx={{
            backgroundColor: NewColors().secondary + 20,
            flexDirection: 'column',
            borderRadius: '16px',
            alignItems: 'center',
            display: 'flex',
            padding: '12px',
            width: '50%',
            gap: '4px',
          }}
        >
          <Typography
            sx={{
              textAlign: 'left',
              fontWeight: 400,
              width: '100%',
              fontSize: 12,
            }}
            color={NewColors().textSecondary}
          >
            Public Presence
          </Typography>

          <Box
            sx={{
              display: 'inline-flex',
              position: 'relative',
            }}
          >
            <CircularProgress
              sx={{
                color: NewColors().borderColor,
              }}
              variant="determinate"
              thickness={4}
              value={100}
              size={80}
            />
            <CircularProgress
              sx={{
                color: NewColors().primary,
                position: 'absolute',
                left: 0,
              }}
              value={trackingSessionRightSideData?.publicPresenceScore || 0}
              variant="determinate"
              thickness={4}
              size={80}
            />
            <Box
              sx={{
                justifyContent: 'center',
                flexDirection: 'column',
                position: 'absolute',
                alignItems: 'center',
                display: 'flex',
                bottom: 0,
                right: 0,
                left: 0,
                top: 0,
              }}
            >
              <Typography
                sx={{
                  fontWeight: 700,
                  fontSize: 14,
                }}
              >
                {trackingSessionRightSideData?.publicPresenceScore}/100
              </Typography>
            </Box>
          </Box>
          <Typography
            sx={{
              fontWeight: 400,
              fontSize: 10,
            }}
            color={NewColors().textSecondary}
          >
            {trackingSessionRightSideData?.publicPresenceLabel}
          </Typography>
        </Box>
      </Box>

      <Box sx={{ flexDirection: isMobile ? 'row' : 'row', display: 'flex', width: '100%', gap: '12px' }}>
        <Box
          sx={{
            backgroundColor: NewColors().primary + 20,
            flexDirection: 'column',
            borderRadius: '16px',
            display: 'flex',
            padding: '12px',
            height: '96px',
            width: '50%',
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
          >
            {trackingSessionRightSideData?.liquidity}
          </Typography>
        </Box>
        <Box
          sx={{
            backgroundColor: NewColors().primary + 20,
            flexDirection: 'column',
            borderRadius: '16px',
            display: 'flex',
            padding: '12px',
            height: '96px',
            width: '50%',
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
            Annual Volume
          </Typography>
          <Typography
            sx={{
              fontWeight: 700,
              fontSize: 20,
            }}
            color={NewColors().primary}
          >
            {trackingSessionRightSideData?.annualVolume || '-'}
          </Typography>
          <Typography
            sx={{
              fontWeight: 400,
              fontSize: 10,
            }}
            color={NewColors().textSecondary}
          >
            {trackingSessionRightSideData?.annualVolumeYoyPct || 'No YoY data'}
          </Typography>
        </Box>
      </Box>

      <Box
        sx={{
          borderBottom: `1px solid ${NewColors().borderColor}`,
          paddingBottom: '16px',
          flexDirection: 'row',
          display: 'flex',
          width: '100%',
          gap: '12px',
        }}
      >
        <Box
          sx={{
            backgroundColor: NewColors().alternativeColor + 20,
            flexDirection: 'column',
            borderRadius: '16px',
            display: 'flex',
            padding: '12px',
            height: '96px',
            width: '50%',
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
            Volatility ({trackingSessionRightSideData?.volatilityPeriod})
          </Typography>
          <Typography
            sx={{
              fontWeight: 700,
              fontSize: 20,
            }}
            color={NewColors().alternativeColor}
          >
            {trackingSessionRightSideData?.volatilityLabel}
          </Typography>
          <Typography
            sx={{
              fontWeight: 400,
              fontSize: 10,
            }}
            color={NewColors().textSecondary}
          >
            Price dispersion
          </Typography>
        </Box>

        <Box
          sx={{
            backgroundColor: NewColors().alternativeColor + 20,
            flexDirection: 'column',
            borderRadius: '16px',
            display: 'flex',
            padding: '12px',
            height: '96px',
            width: '50%',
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
            Interest Growth
          </Typography>
          <Typography
            sx={{
              fontWeight: 700,
              fontSize: 20,
            }}
            color={NewColors().alternativeColor}
          >
            {trackingSessionRightSideData?.interestGrowthLabel}
          </Typography>
          <Typography
            sx={{
              fontWeight: 400,
              fontSize: 10,
            }}
            color={NewColors().textSecondary}
          >
            {trackingSessionRightSideData?.interestGrowthRate}% rate
          </Typography>
        </Box>
      </Box>

      <Box
        sx={{
          flexDirection: 'column',
          paddingBottom: '16px',
          display: 'flex',
          width: '100%',
          gap: '6px',
        }}
      >
        <Box>
          <Box sx={{ marginBottom: '6px', display: 'flex', gap: '6px' }}>
            <BookOpenIcon color={NewColors().primary} size={20} />
            <Typography
              sx={{
                fontWeight: 500,
                fontSize: 14,
              }}
            >
              Institutional Research and Reports
            </Typography>
          </Box>
          <Typography
            sx={{
              fontWeight: 400,
              fontSize: 10,
            }}
            color={NewColors().textSecondary}
          >
            Artist’s Context Reference in Institutional Reports
          </Typography>
        </Box>
        <>
          {institutionalResearch?.institutional_reports_and_research.map((report, index) => (
            <Accordion
              sx={{
                '& .MuiPaper-root': { margin: '0px !important' },
                '& button': { padding: '0px', margin: '0px' },
                '&::before': { display: 'none' },
                borderTop: 'none',
                ...BoxShadowStyles,
                borderRadius: '16px !important',
                overflow: 'hidden',
              }}
              onChange={handleChange(`panel${index}`)}
              expanded={expanded === `panel${index}`}
              disableGutters
              key={index}
            >
              <AccordionSummary
                sx={{
                  '& .MuiAccordionSummary-content': {
                    alignItems: 'center',
                    display: 'flex',
                    margin: '0px',
                    gap: '4px',
                  },
                  backgroundColor: NewColors().cardBackground,
                }}
                expandIcon={
                  <ExpandMoreIcon
                    sx={{ color: NewColors().textSecondary, fontSize: '20px', margin: '6px' }}
                  />
                }
              >
                <FiberManualRecordIcon
                  sx={{ color: NewColors().alternativeColor, marginLeft: '6px', fontSize: '12px' }}
                />
                <Tooltip
                  slotProps={{
                    tooltip: {
                      sx: {
                        border: `1px solid ${NewColors().borderColor}`,
                        bgcolor: NewColors().mineBackground,
                        maxWidth: isMobile ? 400 : 800,
                        borderRadius: '8px',
                      },
                    },
                  }}
                  title={
                    <Typography
                      sx={{
                        fontSize: 12,
                      }}
                      color={NewColors().textPrimary}
                    >
                      {report.source}
                    </Typography>
                  }
                  placement="top-end"
                >
                  <Typography
                    sx={{
                      WebkitBoxOrient: 'vertical',
                      textOverflow: 'ellipsis',
                      display: '-webkit-box',
                      WebkitLineClamp: 1,
                      overflow: 'hidden',
                      fontWeight: 400,
                      fontSize: 12,
                    }}
                  >
                    {report.source}
                  </Typography>
                </Tooltip>
              </AccordionSummary>
              <AccordionDetails
                sx={{
                  backgroundColor: NewColors().blockBackground,
                  color: NewColors().textPrimary,
                  fontSize: '10px',
                  fontWidth: 300,
                  padding: '8px',
                  ...ScrollBarStylesGenerator('90px'),
                }}
              >
                {report.report}
              </AccordionDetails>
            </Accordion>
          ))}
        </>
      </Box>

      <Box sx={{ borderTop: `1px solid ${NewColors().borderColor}`, paddingY: '18px', mt: 'auto' }}>
        <Typography
          sx={{
            fontWeight: 400,
            fontSize: 12,
          }}
          color={NewColors().textSecondary}
        >
          Sources: Public Auctions · Verified Private
        </Typography>
        <Typography
          sx={{
            fontWeight: 400,
            fontSize: 12,
          }}
          color={NewColors().textSecondary}
        >
          Sales · AT Models
        </Typography>
      </Box>
    </Box>
  );
};
