import {
  MagnifyingGlassIcon,
  CheckCircleIcon,
  ArrowRightIcon,
  FileTextIcon,
  SparkleIcon,
  TrendUpIcon,
  MapPinIcon,
} from '@phosphor-icons/react';
import { AccordionSummary, AccordionDetails, Typography, Accordion, Box } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import CircleIcon from '@mui/icons-material/Circle';
import { Link } from 'react-router-dom';

import { IsUnknownArtistBlock } from './UI/IsUnknownArtistBlock';
import { SectionHeader } from './UI/SectionHeader';

import { useSingleArtworkContext } from '/src/Contexts/SingleArtworkContext';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';

type Props = {
  isUnknownArtist: boolean;
};

export const MarketChannels = ({ isUnknownArtist }: Props) => {
  const { singleArtworkValuationData } = useSingleArtworkContext();
  const { isMobile } = useArtyContext();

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
      <SectionHeader title="6. Market Channels" />
      {isUnknownArtist ? (
        <IsUnknownArtistBlock />
      ) : (
        <>
          <Box
            sx={{
              padding: isMobile ? '12px' : '0 24px 24px 24px',
              justifyContent: isMobile ? '' : 'space-between',
              flexDirection: isMobile ? 'column' : 'row',
              display: 'flex',
              width: '100%',
            }}
          >
            <Box sx={{ width: isMobile ? '100%' : '49.3%', flexDirection: 'column', display: 'flex' }}>
              <Box
                sx={{
                  ...BoxShadowStyles,
                  backgroundColor: NewColors().cardBackground,
                  flexDirection: 'column',
                  overflow: 'hidden',
                  display: 'flex',
                  mb: '16px',
                }}
              >
                <Box
                  sx={{
                    backgroundColor: NewColors().alternativeColor + 10,
                    padding: isMobile ? '12px' : '12px 24px',
                    alignItems: 'center',
                    display: 'flex',
                    gap: '16px',
                  }}
                >
                  <SparkleIcon color={NewColors().alternativeColor} size={24} />
                  <Box sx={{ flexDirection: 'column', display: 'flex' }}>
                    <Typography
                      sx={{
                        fontWeight: 600,
                        fontSize: 14,
                      }}
                    >
                      Official Website
                    </Typography>
                    {singleArtworkValuationData.marketChannels?.official_website?.url && (
                      <Box sx={{ alignItems: 'center', display: 'flex', gap: '6px' }}>
                        <CheckCircleIcon color={NewColors().textSecondary} size={14} />
                        <Typography
                          sx={{
                            fontWeight: 500,
                            fontSize: 10,
                          }}
                          color={NewColors().textSecondary}
                        >
                          Verified
                        </Typography>
                      </Box>
                    )}
                  </Box>
                </Box>

                <Box sx={{ padding: isMobile ? '12px' : '24px' }}>
                  <Box
                    sx={{
                      ...BoxShadowStyles,
                      flexDirection: 'column',
                      padding: '16px',
                      display: 'flex',
                    }}
                  >
                    {singleArtworkValuationData.marketChannels?.official_website?.url ? (
                      <>
                        <Typography
                          sx={{
                            fontWeight: 700,
                            fontSize: 14,
                          }}
                          color={NewColors().alternativeColor}
                        >
                          {singleArtworkValuationData.marketChannels?.official_website?.url}
                        </Typography>
                        <Link
                          style={{
                            textDecoration: 'none',
                            alignItems: 'center',
                            width: 'max-content',
                            marginTop: '8px',
                            display: 'flex',
                            gap: '6px',
                          }}
                          to={singleArtworkValuationData.marketChannels?.official_website?.url}
                          target="_blank"
                        >
                          <Typography
                            sx={{
                              '&: hover': {
                                textDecoration: 'underline',
                              },

                              width: 'max-content',

                              fontSize: 12,
                            }}
                            color={NewColors().textSecondary}
                          >
                            Visit official website
                          </Typography>
                          <ArrowRightIcon color={NewColors().textSecondary} size={16} />
                        </Link>
                      </>
                    ) : (
                      <>
                        <Typography
                          sx={{
                            fontWeight: 700,
                            fontSize: 14,
                          }}
                        >
                          Entry Not Found
                        </Typography>
                        <Typography
                          sx={{
                            width: 'max-content',
                            fontSize: 12,
                            mt: '8px',
                          }}
                          color={NewColors().textSecondary}
                        >
                          No official website available
                        </Typography>
                      </>
                    )}
                  </Box>
                </Box>
              </Box>

              <Accordion
                sx={{
                  '&::before': { display: 'none' },
                  '& button': { padding: '0px' },
                  borderTop: 'none',
                  ...BoxShadowStyles,
                  overflow: 'hidden',
                  mb: '16px',
                }}
                defaultExpanded
              >
                <AccordionSummary
                  sx={{
                    '& .MuiAccordionSummary-content': {
                      alignItems: 'center',
                      paddingLeft: '12px',
                      display: 'flex',
                      gap: '16px',
                    },
                    backgroundColor: NewColors().blockBackground,
                  }}
                  expandIcon={
                    <ExpandMoreIcon
                      sx={{ color: NewColors().textSecondary, fontSize: '28px', margin: '12px' }}
                    />
                  }
                >
                  <MapPinIcon color={NewColors().alternativeColor} size={22} />
                  <Typography
                    sx={{
                      fontWeight: 700,
                    }}
                    component="span"
                  >
                    Galleries
                  </Typography>
                </AccordionSummary>
                <AccordionDetails sx={{ padding: '16px' }}>
                  <Box sx={{ ...BoxShadowStyles, padding: '16px' }}>
                    {singleArtworkValuationData.marketChannels?.galleries?.length > 0 ? (
                      <Box sx={{ flexDirection: 'column', display: 'flex', gap: '8px' }}>
                        {singleArtworkValuationData.marketChannels?.galleries.map(
                          (item: { url: 'string'; name: string }) => {
                            return (
                              <Box
                                sx={{
                                  borderBottom: `1px solid ${NewColors().borderColor}`,
                                  flexDirection: 'column',
                                  display: 'flex',
                                  pb: '12px',
                                }}
                                key={item.url}
                              >
                                <Box sx={{ alignItems: 'center', display: 'flex', gap: '6px' }}>
                                  <CircleIcon sx={{ color: NewColors().textPrimary, fontSize: '6px' }} />
                                  <Typography
                                    sx={{
                                      fontSize: isMobile ? 12 : 14,
                                      fontWeight: 600,
                                    }}
                                    component="span"
                                  >
                                    {item.name}
                                  </Typography>
                                </Box>
                                <Link
                                  style={{
                                    textDecoration: 'none',
                                    alignItems: 'center',
                                    paddingRight: '16px',
                                    width: 'max-content',
                                    display: 'flex',
                                    gap: '6px',
                                  }}
                                  target="_blank"
                                  to={item.url}
                                >
                                  <Typography
                                    sx={{
                                      '&: hover': {
                                        textDecoration: 'underline',
                                      },

                                      maxWidth: isMobile ? '200px' : '800px',

                                      textOverflow: 'ellipsis',
                                      whiteSpace: 'nowrap',
                                      overflow: 'hidden',
                                      fontSize: 10,
                                    }}
                                    color={NewColors().textSecondary}
                                  >
                                    {item.url}
                                  </Typography>
                                  <ArrowRightIcon color={NewColors().alternativeColor} size={16} />
                                </Link>
                              </Box>
                            );
                          },
                        )}
                      </Box>
                    ) : (
                      <Typography
                        sx={{
                          textAlign: 'center',
                          fontStyle: 'italic',
                        }}
                        color={NewColors().textSecondary}
                      >
                        No Information
                      </Typography>
                    )}
                  </Box>
                </AccordionDetails>
              </Accordion>

              <Accordion
                sx={{
                  '&::before': { display: 'none' },
                  '& button': { padding: '0px' },
                  borderTop: 'none',
                  ...BoxShadowStyles,
                  borderRadius: '16px !important',
                  overflow: 'hidden',
                }}
                defaultExpanded
              >
                <AccordionSummary
                  sx={{
                    '& .MuiAccordionSummary-content': {
                      alignItems: 'center',
                      paddingLeft: '12px',
                      display: 'flex',
                      gap: '16px',
                    },
                    backgroundColor: NewColors().blockBackground,
                  }}
                  expandIcon={
                    <ExpandMoreIcon
                      sx={{ color: NewColors().textSecondary, fontSize: '28px', margin: '12px' }}
                    />
                  }
                >
                  <TrendUpIcon color={NewColors().alternativeColor} size={22} />
                  <Typography
                    sx={{
                      fontWeight: 700,
                    }}
                    component="span"
                  >
                    Auctions
                  </Typography>
                </AccordionSummary>
                <AccordionDetails sx={{ padding: '16px' }}>
                  <Box sx={{ ...BoxShadowStyles, padding: '16px' }}>
                    {singleArtworkValuationData.marketChannels?.auctions?.length > 0 ? (
                      <Box sx={{ flexDirection: 'column', display: 'flex', gap: '8px' }}>
                        {singleArtworkValuationData.marketChannels?.auctions.map(
                          (item: { url: 'string'; name: string }) => {
                            return (
                              <Box
                                sx={{
                                  borderBottom: `1px solid ${NewColors().borderColor}`,
                                  flexDirection: 'column',
                                  display: 'flex',
                                  pb: '12px',
                                }}
                                key={item.url}
                              >
                                <Box sx={{ alignItems: 'center', display: 'flex', gap: '6px' }}>
                                  <CircleIcon sx={{ color: NewColors().textPrimary, fontSize: '6px' }} />
                                  <Typography
                                    sx={{
                                      fontSize: isMobile ? 12 : 14,
                                      fontWeight: 600,
                                    }}
                                    component="span"
                                  >
                                    {item.name}
                                  </Typography>
                                </Box>
                                <Link
                                  style={{
                                    textDecoration: 'none',
                                    alignItems: 'center',
                                    paddingRight: '16px',
                                    width: 'max-content',
                                    display: 'flex',
                                    gap: '6px',
                                  }}
                                  target="_blank"
                                  to={item.url}
                                >
                                  <Typography
                                    sx={{
                                      '&: hover': {
                                        textDecoration: 'underline',
                                      },

                                      maxWidth: isMobile ? '200px' : '800px',

                                      textOverflow: 'ellipsis',
                                      whiteSpace: 'nowrap',
                                      overflow: 'hidden',
                                      fontSize: 12,
                                    }}
                                    color={NewColors().textSecondary}
                                    component="span"
                                  >
                                    {item.url}
                                  </Typography>
                                  <ArrowRightIcon color={NewColors().alternativeColor} size={16} />
                                </Link>
                              </Box>
                            );
                          },
                        )}
                      </Box>
                    ) : (
                      <Typography
                        sx={{
                          textAlign: 'center',
                          fontStyle: 'italic',
                        }}
                        color={NewColors().textSecondary}
                      >
                        No Information
                      </Typography>
                    )}
                  </Box>
                </AccordionDetails>
              </Accordion>
            </Box>

            <Box
              sx={{
                width: isMobile ? '100%' : '49.3%',
                mt: isMobile ? '16px' : '',
                flexDirection: 'column',
                display: 'flex',
              }}
            >
              <Box
                sx={{
                  ...BoxShadowStyles,
                  backgroundColor: NewColors().cardBackground,
                  flexDirection: 'column',
                  overflow: 'hidden',
                  display: 'flex',
                  mb: '16px',
                }}
              >
                <Box
                  sx={{
                    backgroundColor: NewColors().primary + 10,
                    padding: isMobile ? '12px' : '12px 24px',
                    alignItems: 'center',
                    display: 'flex',
                    gap: '16px',
                  }}
                >
                  <FileTextIcon color={NewColors().primary} size={24} />
                  <Box sx={{ flexDirection: 'column', display: 'flex' }}>
                    <Typography
                      sx={{
                        fontWeight: 600,
                        fontSize: 14,
                      }}
                    >
                      Wikipedia
                    </Typography>
                    {singleArtworkValuationData.marketChannels?.official_website?.url && (
                      <Box sx={{ height: '15px' }}></Box>
                    )}
                  </Box>
                </Box>
                <Box sx={{ padding: isMobile ? '12px' : '24px' }}>
                  <Box
                    sx={{
                      ...BoxShadowStyles,
                      flexDirection: 'column',
                      padding: '16px',
                      display: 'flex',
                    }}
                  >
                    {singleArtworkValuationData.marketChannels?.wikipedia?.url ? (
                      <>
                        <Typography
                          sx={{
                            fontWeight: 700,
                            fontSize: 14,
                          }}
                          color={NewColors().primary}
                        >
                          Wikipedia Url
                        </Typography>
                        <Link
                          style={{
                            textDecoration: 'none',
                            alignItems: 'center',
                            width: 'max-content',
                            marginTop: '8px',
                            display: 'flex',
                            gap: '6px',
                          }}
                          to={singleArtworkValuationData.marketChannels?.wikipedia?.url}
                          target="_blank"
                        >
                          <Typography
                            sx={{
                              '&: hover': {
                                textDecoration: 'underline',
                              },

                              width: 'max-content',

                              fontSize: 12,
                            }}
                            color={NewColors().textSecondary}
                          >
                            Visit wikipedia website
                          </Typography>
                          <ArrowRightIcon color={NewColors().textSecondary} size={16} />
                        </Link>
                      </>
                    ) : (
                      <>
                        <Typography
                          sx={{
                            fontWeight: 700,
                            fontSize: 14,
                          }}
                        >
                          Entry Not Found
                        </Typography>
                        <Typography
                          sx={{
                            width: 'max-content',
                            fontSize: 12,
                            mt: '8px',
                          }}
                          color={NewColors().textSecondary}
                        >
                          No Wikipedia article currently available
                        </Typography>
                      </>
                    )}
                  </Box>
                </Box>
              </Box>

              <Accordion
                sx={{
                  '&::before': { display: 'none' },
                  '& button': { padding: '0px' },
                  borderTop: 'none',
                  ...BoxShadowStyles,
                  overflow: 'hidden',
                  mb: '16px',
                }}
                defaultExpanded
              >
                <AccordionSummary
                  sx={{
                    '& .MuiAccordionSummary-content': {
                      alignItems: 'center',
                      paddingLeft: '12px',
                      display: 'flex',
                      gap: '16px',
                    },
                    backgroundColor: NewColors().blockBackground,
                  }}
                  expandIcon={
                    <ExpandMoreIcon
                      sx={{ color: NewColors().textSecondary, fontSize: '28px', margin: '12px' }}
                    />
                  }
                >
                  <MagnifyingGlassIcon color={NewColors().alternativeColor} size={22} />

                  <Typography
                    sx={{
                      fontWeight: 700,
                    }}
                    component="span"
                  >
                    Online Marketplaces
                  </Typography>
                </AccordionSummary>
                <AccordionDetails sx={{ padding: '16px' }}>
                  <Box sx={{ ...BoxShadowStyles, padding: '16px' }}>
                    {singleArtworkValuationData.marketChannels?.online_marketplaces?.length > 0 ? (
                      <Box sx={{ flexDirection: 'column', display: 'flex', gap: '8px' }}>
                        {singleArtworkValuationData.marketChannels?.online_marketplaces.map(
                          (item: { url: 'string'; name: string }) => {
                            return (
                              <Box
                                sx={{
                                  borderBottom: `1px solid ${NewColors().borderColor}`,
                                  flexDirection: 'column',
                                  display: 'flex',
                                  pb: '12px',
                                }}
                                key={item.url}
                              >
                                <Box sx={{ alignItems: 'center', display: 'flex', gap: '6px' }}>
                                  <CircleIcon sx={{ color: NewColors().textPrimary, fontSize: '6px' }} />
                                  <Typography
                                    sx={{
                                      fontSize: isMobile ? 12 : 14,
                                      fontWeight: 600,
                                    }}
                                    component="span"
                                  >
                                    {item.name}
                                  </Typography>
                                </Box>
                                <Link
                                  style={{
                                    textDecoration: 'none',
                                    alignItems: 'center',
                                    paddingRight: '16px',
                                    width: 'max-content',
                                    display: 'flex',
                                    gap: '6px',
                                  }}
                                  target="_blank"
                                  to={item.url}
                                >
                                  <Typography
                                    sx={{
                                      '&: hover': {
                                        textDecoration: 'underline',
                                      },

                                      maxWidth: isMobile ? '200px' : '800px',

                                      textOverflow: 'ellipsis',
                                      whiteSpace: 'nowrap',
                                      overflow: 'hidden',
                                      fontSize: 12,
                                    }}
                                    color={NewColors().textSecondary}
                                    component="span"
                                  >
                                    {item.url}
                                  </Typography>
                                  <ArrowRightIcon color={NewColors().alternativeColor} size={16} />
                                </Link>
                              </Box>
                            );
                          },
                        )}
                      </Box>
                    ) : (
                      <Typography
                        sx={{
                          textAlign: 'center',
                          fontStyle: 'italic',
                        }}
                        color={NewColors().textSecondary}
                      >
                        No Information
                      </Typography>
                    )}
                  </Box>
                </AccordionDetails>
              </Accordion>

              <Accordion
                sx={{
                  '&::before': { display: 'none' },
                  '& button': { padding: '0px' },
                  borderTop: 'none',
                  ...BoxShadowStyles,
                  borderRadius: '16px !important',
                  overflow: 'hidden',
                }}
                defaultExpanded
              >
                <AccordionSummary
                  sx={{
                    '& .MuiAccordionSummary-content': {
                      alignItems: 'center',
                      paddingLeft: '12px',
                      display: 'flex',
                      gap: '16px',
                    },
                    backgroundColor: NewColors().blockBackground,
                  }}
                  expandIcon={
                    <ExpandMoreIcon
                      sx={{ color: NewColors().textSecondary, fontSize: '28px', margin: '12px' }}
                    />
                  }
                >
                  <FileTextIcon color={NewColors().alternativeColor} size={22} />
                  <Typography
                    sx={{
                      fontWeight: 700,
                    }}
                    component="span"
                  >
                    Museums
                  </Typography>
                </AccordionSummary>
                <AccordionDetails sx={{ padding: '16px' }}>
                  <Box sx={{ ...BoxShadowStyles, padding: '16px' }}>
                    {singleArtworkValuationData.marketChannels?.museums?.length > 0 ? (
                      <Box sx={{ flexDirection: 'column', display: 'flex', gap: '8px' }}>
                        {singleArtworkValuationData.marketChannels?.museums.map(
                          (item: { url: 'string'; name: string }) => {
                            return (
                              <Box
                                sx={{
                                  borderBottom: `1px solid ${NewColors().borderColor}`,
                                  flexDirection: 'column',
                                  display: 'flex',
                                  pb: '12px',
                                }}
                                key={item.url}
                              >
                                <Box sx={{ alignItems: 'center', display: 'flex', gap: '6px' }}>
                                  <CircleIcon sx={{ color: NewColors().textPrimary, fontSize: '6px' }} />
                                  <Typography
                                    sx={{
                                      fontSize: isMobile ? 12 : 14,
                                      fontWeight: 700,
                                    }}
                                    component="span"
                                  >
                                    {item.name}
                                  </Typography>
                                </Box>
                                <Link
                                  style={{
                                    textDecoration: 'none',
                                    alignItems: 'center',
                                    paddingRight: '16px',
                                    width: 'max-content',
                                    display: 'flex',
                                    gap: '6px',
                                  }}
                                  target="_blank"
                                  to={item.url}
                                >
                                  <Typography
                                    sx={{
                                      '&: hover': {
                                        textDecoration: 'underline',
                                      },

                                      maxWidth: isMobile ? '200px' : '800px',

                                      textOverflow: 'ellipsis',
                                      whiteSpace: 'nowrap',
                                      overflow: 'hidden',
                                      fontSize: 12,
                                    }}
                                    color={NewColors().textSecondary}
                                    component="span"
                                  >
                                    {item.url}
                                  </Typography>
                                  <ArrowRightIcon color={NewColors().alternativeColor} size={16} />
                                </Link>
                              </Box>
                            );
                          },
                        )}
                      </Box>
                    ) : (
                      <Typography
                        sx={{
                          textAlign: 'center',
                          fontStyle: 'italic',
                        }}
                        color={NewColors().textSecondary}
                      >
                        No Information
                      </Typography>
                    )}
                  </Box>
                </AccordionDetails>
              </Accordion>
            </Box>
          </Box>
        </>
      )}
    </Box>
  );
};
