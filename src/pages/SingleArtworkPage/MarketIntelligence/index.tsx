import { ChartLineIcon, BookOpenIcon, SparkleIcon, TrendUpIcon, ShieldIcon } from '@phosphor-icons/react';
import { AccordionSummary, AccordionDetails, Typography, Accordion, Box } from '@mui/material';
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { useState } from 'react';

import { IsUnknownArtistBlock } from '../UI/IsUnknownArtistBlock';
import { ArtistMarketContext } from './ArtistMarketContext';
import { SectionHeader } from '../UI/SectionHeader';

import { useSingleArtworkContext } from '/src/Contexts/SingleArtworkContext';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';

type Props = {
  isUnknownArtist: boolean;
};

export const MarketIntelligence = ({ isUnknownArtist }: Props) => {
  const [expanded, setExpanded] = useState<false | string>('panel0');

  const { singleArtworkValuationData } = useSingleArtworkContext();
  const { isMobile } = useArtyContext();

  const handleChange = (panel: string) => (event: React.SyntheticEvent, isExpanded: boolean) => {
    setExpanded(isExpanded ? panel : false);
  };

  const generateColor = (value: string) => {
    if (value === 'Excellent' || value === 'Very Good') return NewColors().alternativeColor;
    if (value === 'Good') return NewColors().primary;
    if (value === 'Fair') return NewColors().warning;
    if (value === 'Poor') return NewColors().invalid;
    return NewColors().textPrimary;
  };

  const generateColor2 = (value: string) => {
    if (value === 'High') return NewColors().invalid;
    if (value === 'Medium') return NewColors().primary;
    if (value === 'Low') return NewColors().alternativeColor;
    return NewColors().textPrimary;
  };

  const generateColor3 = (value: string) => {
    if (value === 'High') return NewColors().invalid;
    if (value === 'Medium') return NewColors().primary;
    if (value === 'Low') return NewColors().alternativeColor;
    return NewColors().textPrimary;
  };

  return (
    <Box
      sx={{
        backgroundColor: NewColors().mineBackground,
        ...BoxShadowStyles,
        flexDirection: 'column',
        display: 'flex',
        width: '100%',
      }}
    >
      <SectionHeader description="Real-time Indexes & Market Conditions" title="9. Market Intelligence" />
      {isUnknownArtist ? (
        <IsUnknownArtistBlock />
      ) : (
        <>
          <Box
            sx={{
              padding: isMobile ? '12px' : '0 24px 0px 24px',
              flexDirection: isMobile ? 'column' : 'row',
              display: 'flex',
              width: '100%',
              gap: '16px',
            }}
          >
            <Box
              sx={{
                backgroundColor: NewColors().alternativeColor + 10,
                ...BoxShadowStyles,
                padding: isMobile ? '12px' : '24px',
                width: isMobile ? '100%' : '50%',
                gap: isMobile ? '8px' : '16px',
                flexDirection: 'column',
                display: 'flex',
              }}
            >
              <Box sx={{ alignItems: 'center', display: 'flex', gap: '8px' }}>
                <ChartLineIcon color={NewColors().alternativeColor} size={16} />
                <Typography
                  sx={{
                    fontWeight: 500,
                    fontSize: 14,
                  }}
                >
                  AMI (Global Market)
                </Typography>
              </Box>
              <Box sx={{ alignItems: 'center', display: 'flex', gap: '16px' }}>
                <Typography
                  sx={{
                    fontWeight: isMobile ? 600 : 700,
                    fontSize: isMobile ? 18 : 26,
                  }}
                  color={generateColor(singleArtworkValuationData.marketIntelligence?.ami_label)}
                >
                  {singleArtworkValuationData.marketIntelligence?.ami}/100
                </Typography>
                <Box
                  sx={{
                    backgroundColor:
                      generateColor(singleArtworkValuationData.marketIntelligence?.ami_label) + 20,
                    borderRadius: '10px',
                    padding: '4px 12px',
                  }}
                >
                  <Typography
                    sx={{
                      fontWeight: 500,
                      fontSize: 12,
                    }}
                    color={generateColor(singleArtworkValuationData.marketIntelligence?.ami_label)}
                  >
                    {singleArtworkValuationData.marketIntelligence?.ami_label}
                  </Typography>
                </Box>
              </Box>
              <Typography
                sx={{
                  fontWeight: 600,
                  fontSize: 14,
                }}
                color={NewColors().textSecondary}
              >
                Stable
              </Typography>
              {singleArtworkValuationData.marketIntelligence?.ami_reasoning && (
                <Box
                  sx={{
                    backgroundColor: NewColors().primary + 10,
                    borderRadius: '16px',
                    padding: '12px',
                    width: '100%',
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: 12,
                    }}
                    color={NewColors().textSecondary}
                  >
                    {singleArtworkValuationData.marketIntelligence?.ami_reasoning}
                  </Typography>
                </Box>
              )}
              <Box
                sx={{
                  backgroundColor: NewColors().cardBackground,
                  borderRadius: '16px',
                  padding: '12px',
                  width: '100%',
                }}
              >
                <Typography
                  sx={{
                    fontSize: 12,
                  }}
                  color={NewColors().textSecondary}
                >
                  AMI Global (ArtyTraders Local Market Intelligence) is a proprietary AI-driven market
                  intelligence framework that evaluates the complete ecosystem surrounding an artwork. The
                  index is generated through ArtyTraders' proprietary models by analyzing more than 300
                  Artwork DNA characteristics, 52 Artist Event Intelligence categories, historical public and
                  private available sales data, visual and market similarity networks, collector demand,
                  institutional activity, gallery representation, exhibition history, media intelligence,
                  liquidity dynamics, pricing behavior, and continuously monitored global market signals.
                  Rather than assessing only the artwork itself, AMI measures the underlying strength, demand,
                  liquidity, volatility, structural risk, and long-term investment quality of the artist's
                  market. The framework provides a standardized market intelligence score applicable across
                  emerging, established, and blue-chip artists, enabling consistent comparison regardless of
                  market segment.
                </Typography>
              </Box>
            </Box>

            <Box
              sx={{
                backgroundColor: NewColors().secondary + 10,
                ...BoxShadowStyles,
                padding: isMobile ? '12px' : '24px',
                width: isMobile ? '100%' : '50%',
                gap: isMobile ? '8px' : '16px',
                flexDirection: 'column',
                display: 'flex',
              }}
            >
              <Box sx={{ alignItems: 'center', display: 'flex', gap: '8px' }}>
                <TrendUpIcon color={NewColors().alternativeColor} size={16} />
                <Typography
                  sx={{
                    fontWeight: 500,
                    fontSize: 14,
                  }}
                >
                  AMI (Local Market)
                </Typography>
              </Box>
              <Box sx={{ alignItems: 'center', display: 'flex', gap: '16px' }}>
                <Typography
                  sx={{
                    fontWeight: isMobile ? 600 : 700,
                    fontSize: isMobile ? 18 : 26,
                  }}
                  color={generateColor(singleArtworkValuationData.marketIntelligence?.local_ami_label)}
                >
                  {singleArtworkValuationData.marketIntelligence?.local_ami}/100
                </Typography>
                <Box
                  sx={{
                    backgroundColor:
                      generateColor(singleArtworkValuationData.marketIntelligence?.local_ami_label) + 20,
                    borderRadius: '10px',
                    padding: '4px 12px',
                  }}
                >
                  <Typography
                    sx={{
                      fontWeight: 500,
                      fontSize: 12,
                    }}
                    color={generateColor(singleArtworkValuationData.marketIntelligence?.local_ami_label)}
                  >
                    {singleArtworkValuationData.marketIntelligence?.local_ami_label}
                  </Typography>
                </Box>
              </Box>
              <Typography
                sx={{
                  fontWeight: 600,
                  fontSize: 14,
                }}
                color={NewColors().textSecondary}
              >
                Stable
              </Typography>
              {singleArtworkValuationData.marketIntelligence?.local_ami_reasoning && (
                <Box
                  sx={{
                    backgroundColor: NewColors().primary + 10,
                    borderRadius: '16px',
                    padding: '12px',
                    width: '100%',
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: 12,
                    }}
                    color={NewColors().textSecondary}
                  >
                    {singleArtworkValuationData.marketIntelligence?.local_ami_reasoning}
                  </Typography>
                </Box>
              )}
              <Box
                sx={{
                  backgroundColor: NewColors().cardBackground,
                  borderRadius: '16px',
                  padding: '12px',
                  width: '100%',
                }}
              >
                <Typography
                  sx={{
                    fontSize: 12,
                  }}
                  color={NewColors().textSecondary}
                >
                  AMI Local (ArtyTraders Market Intelligence) is a proprietary AI-driven framework designed to
                  measure an artist's overall position within a local art market. The index combines public
                  and private market activity with collector demand, institutional recognition, gallery
                  representation, exhibitions, media intelligence, cultural relevance, pricing behavior,
                  liquidity, comparable artist analysis, career development, and regional market dynamics to
                  produce a standardized measure of local market strength. Rather than focusing solely on
                  sales performance, AMI Local evaluates the complete ecosystem surrounding an artist,
                  identifying their reputation, influence, demand, and investment quality within their home
                  market.
                </Typography>
              </Box>
            </Box>

            <Box
              sx={{
                backgroundColor: NewColors().primary + 10,
                padding: isMobile ? '12px' : '24px',
                width: isMobile ? '100%' : '50%',
                ...BoxShadowStyles,
                gap: isMobile ? '8px' : '16px',
                flexDirection: 'column',
                display: 'flex',
              }}
            >
              <Box sx={{ alignItems: 'center', display: 'flex', gap: '8px' }}>
                <ShieldIcon color={NewColors().primary} size={16} />
                <Typography
                  sx={{
                    fontWeight: 500,
                    fontSize: 14,
                  }}
                >
                  Market Risk
                </Typography>
              </Box>
              <Typography
                sx={{
                  fontWeight: isMobile ? 600 : 700,
                  fontSize: isMobile ? 18 : 26,
                }}
                color={NewColors().primary}
              >
                {singleArtworkValuationData.marketIntelligence?.market_risk}
              </Typography>
              <Typography
                sx={{
                  fontWeight: 600,
                  fontSize: 14,
                }}
                color={NewColors().textSecondary}
              >
                Monitored
              </Typography>

              <Box
                sx={{
                  backgroundColor: NewColors().cardBackground,
                  justifyContent: 'space-between',
                  borderRadius: '16px',
                  padding: '12px',
                  display: 'flex',
                }}
              >
                <Box sx={{ flexDirection: 'column', display: 'flex' }}>
                  <Typography
                    sx={{
                      fontWeight: 600,
                      fontSize: 12,
                    }}
                  >
                    Market Risk
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: 10,
                    }}
                    color={NewColors().textSecondary}
                  >
                    Macro + seasonality factors
                  </Typography>
                </Box>
                <Typography
                  sx={{
                    fontWeight: 700,
                    fontSize: 12,
                  }}
                  color={NewColors().primary}
                >
                  {singleArtworkValuationData.marketIntelligence?.market_risk}
                </Typography>
              </Box>

              <Box
                sx={{
                  backgroundColor: NewColors().cardBackground,
                  justifyContent: 'space-between',
                  borderRadius: '16px',
                  padding: '12px',
                  display: 'flex',
                }}
              >
                <Box sx={{ flexDirection: 'column', display: 'flex' }}>
                  <Typography
                    sx={{
                      fontWeight: 600,
                      fontSize: 12,
                    }}
                  >
                    Artist Risk
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: 10,
                    }}
                    color={NewColors().textSecondary}
                  >
                    Career trajectory stable
                  </Typography>
                </Box>
                <Typography
                  sx={{
                    fontWeight: 700,
                    fontSize: 12,
                  }}
                  color={generateColor2(singleArtworkValuationData.marketIntelligence?.artist_risk)}
                >
                  {singleArtworkValuationData.marketIntelligence?.artist_risk}
                </Typography>
              </Box>

              <Box
                sx={{
                  backgroundColor: NewColors().cardBackground,
                  justifyContent: 'space-between',
                  borderRadius: '16px',
                  padding: '12px',
                  display: 'flex',
                }}
              >
                <Box sx={{ flexDirection: 'column', display: 'flex' }}>
                  <Typography
                    sx={{
                      fontWeight: 600,
                      fontSize: 12,
                    }}
                  >
                    Artwork-Specific Risk
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: 10,
                    }}
                    color={NewColors().textSecondary}
                  >
                    Condition & provenance verified
                  </Typography>
                </Box>
                <Typography
                  sx={{
                    fontWeight: 700,
                    fontSize: 12,
                  }}
                  color={generateColor2(singleArtworkValuationData.marketIntelligence?.artwork_risk)}
                >
                  {singleArtworkValuationData.marketIntelligence?.artwork_risk}
                </Typography>
              </Box>

              <Box
                sx={{
                  backgroundColor: NewColors().cardBackground,
                  justifyContent: 'space-between',
                  borderRadius: '16px',
                  padding: '12px',
                  display: 'flex',
                }}
              >
                <Box sx={{ flexDirection: 'column', display: 'flex' }}>
                  <Typography
                    sx={{
                      fontWeight: 600,
                      fontSize: 12,
                    }}
                  >
                    Liquidity Risk
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: 10,
                    }}
                    color={NewColors().textSecondary}
                  >
                    Moderate exit velocity
                  </Typography>
                </Box>
                <Typography
                  sx={{
                    fontWeight: 700,
                    fontSize: 12,
                  }}
                  color={generateColor3(singleArtworkValuationData.marketIntelligence?.liquidity_risk)}
                >
                  {singleArtworkValuationData.marketIntelligence?.liquidity_risk}
                </Typography>
              </Box>
            </Box>
          </Box>
          <Box
            sx={{
              mb: singleArtworkValuationData.institutionalResearch?.institutional_reports_and_research
                ? ''
                : '24px',
              width: `calc(100% - ${isMobile ? '24px' : '48px'} )`,
              border: `1px solid ${NewColors().primary}`,
              backgroundColor: NewColors().primary + 10,
              padding: isMobile ? '12px' : '12px 24px',
              mt: isMobile ? '12px' : '24px',
              ml: isMobile ? '12px' : '24px',
              flexDirection: 'column',
              borderRadius: '16px',
              display: 'flex',
            }}
          >
            <Box sx={{ justifyContent: 'space-between', alignItems: 'center', display: 'flex' }}>
              <Box sx={{ alignItems: 'center', display: 'flex', gap: '8px' }}>
                <SparkleIcon color={NewColors().textSecondary} weight="fill" size={18} />
                <Typography
                  sx={{
                    fontWeight: isMobile ? 600 : 700,
                    fontSize: isMobile ? 12 : 14,
                  }}
                >
                  Momentum (Market)
                </Typography>
              </Box>
              <Typography
                sx={{
                  fontWeight: isMobile ? 600 : 700,
                  fontSize: isMobile ? 20 : 30,
                }}
                color={NewColors().alternativeColor}
              >
                {singleArtworkValuationData.marketIntelligence?.momentum}
              </Typography>
            </Box>
            <Typography
              sx={{
                fontSize: isMobile ? 10 : 12,
              }}
              color={NewColors().textSecondary}
            >
              All prices adjusted for inflation, auction premiums, and platform fees to enable direct
              comparison across different sales channels and time periods.
            </Typography>
          </Box>

          {singleArtworkValuationData.institutionalResearch?.institutional_reports_and_research && (
            <Box
              sx={{
                padding: isMobile ? '12px' : '24px',
                width: '100%',
              }}
            >
              <Box
                sx={{
                  backgroundColor: NewColors().secondary + 10,
                  padding: isMobile ? '12px' : '24px',
                  flexDirection: 'column',
                  display: 'flex',
                  width: '100%',
                  ...BoxShadowStyles,
                  gap: '12px',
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
                  {singleArtworkValuationData.institutionalResearch?.institutional_reports_and_research.map(
                    (
                      report: {
                        report: string;
                        source: string;
                      },
                      index: number,
                    ) => (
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
                              sx={{ color: NewColors().textSecondary, fontSize: '20px', margin: '12px' }}
                            />
                          }
                        >
                          <FiberManualRecordIcon
                            sx={{ color: NewColors().alternativeColor, marginLeft: '12px', fontSize: '12px' }}
                          />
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
                        </AccordionSummary>
                        <AccordionDetails
                          sx={{
                            backgroundColor: NewColors().blockBackground,
                            color: NewColors().textPrimary,
                            fontSize: '12px',
                            padding: '12px',
                            fontWidth: 300,
                          }}
                        >
                          {report.report}
                        </AccordionDetails>
                      </Accordion>
                    ),
                  )}
                </>
              </Box>
            </Box>
          )}
          <ArtistMarketContext />
        </>
      )}
    </Box>
  );
};
