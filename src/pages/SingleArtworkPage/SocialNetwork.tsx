import {
  InstagramLogoIcon,
  FacebookLogoIcon,
  CheckCircleIcon,
  ArrowRightIcon,
  PulseIcon,
} from '@phosphor-icons/react';
import { CircularProgress, LinearProgress, Typography, Box } from '@mui/material';
import { Link } from 'react-router-dom';

import { IsUnknownArtistBlock } from './UI/IsUnknownArtistBlock';
import { safeHTML } from './ValuationBrief/full/util';
import { SectionHeader } from './UI/SectionHeader';

import { useSingleArtworkContext } from '/src/Contexts/SingleArtworkContext';
import { AnimatedNumber, ringDrawSx } from '/src/common/motion';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';

type Props = {
  isUnknownArtist: boolean;
};

export const SocialNetwork = ({ isUnknownArtist }: Props) => {
  const { singleArtworkValuationData } = useSingleArtworkContext();
  const { isMobile } = useArtyContext();

  const value = singleArtworkValuationData.socialNetworkAnalysis?.social_media_percentage;
  const max = 100;
  const percentage = (value / max) * 100;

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
      <SectionHeader
        description="Digital Footprint & Engagement Metrics"
        title="7. Social Network Analysis"
      />
      {isUnknownArtist ? (
        <IsUnknownArtistBlock />
      ) : (
        <>
          <Box
            sx={{
              padding: isMobile ? '12px' : '0 24px 24px 24px',
              flexDirection: isMobile ? 'column' : 'row',
              gap: isMobile ? '16px' : '24px',
              display: 'flex',
              width: '100%',
            }}
          >
            <Box sx={{ width: isMobile ? '100%' : '35%' }}>
              <Box
                sx={{
                  ...BoxShadowStyles,
                  backgroundColor: NewColors().cardBackground,
                  padding: isMobile ? '12px' : '24px',
                  flexDirection: 'column',
                  alignItems: 'center',
                  display: 'flex',
                  gap: '16px',
                }}
              >
                <Typography
                  sx={{
                    textAlign: 'left',
                    fontWeight: 500,
                    fontSize: 16,
                  }}
                >
                  Social Media Presence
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
                    size={140}
                  />
                  <CircularProgress
                    sx={{
                      ...ringDrawSx(),
                      color: NewColors().primary,
                      position: 'absolute',
                      left: 0,
                    }}
                    variant="determinate"
                    value={percentage}
                    thickness={4}
                    size={140}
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
                        fontSize: 36,
                      }}
                    >
                      {Number.isFinite(Number(value)) ? <AnimatedNumber value={Number(value)} /> : value}
                    </Typography>
                    <Typography
                      sx={{
                        fontWeight: 700,
                        fontSize: 14,
                      }}
                      color={NewColors().textSecondary}
                    >
                      /{max}
                    </Typography>
                  </Box>
                </Box>
                <Typography
                  sx={{
                    fontSize: 12,
                  }}
                  color={NewColors().textSecondary}
                >
                  Growing Presence
                </Typography>
              </Box>

              <Box
                sx={{
                  ...BoxShadowStyles,
                  backgroundColor: NewColors().cardBackground,
                  padding: isMobile ? '12px' : '24px',
                  flexDirection: 'column',
                  display: 'flex',
                  gap: '12px',
                  mt: '16px',
                }}
              >
                <Typography
                  sx={{
                    fontWeight: 600,
                    fontSize: 14,
                  }}
                >
                  Score Breakdown
                </Typography>

                <Box>
                  <Box
                    sx={{
                      justifyContent: 'space-between',
                      display: 'flex',
                      mb: 1,
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: 14,
                      }}
                    >
                      Engagement
                    </Typography>
                    <Typography
                      sx={{
                        fontWeight: 500,
                        fontSize: 14,
                      }}
                      color={NewColors().textSecondary}
                    >
                      {singleArtworkValuationData.socialNetworkAnalysis?.scoreBreakdown?.engagement}/100
                    </Typography>
                  </Box>

                  <LinearProgress
                    sx={{
                      '& .MuiLinearProgress-bar': {
                        backgroundColor: NewColors().alternativeColor,
                      },
                      backgroundColor: NewColors().borderColor,
                      borderRadius: 4,
                      height: 8,
                    }}
                    value={singleArtworkValuationData.socialNetworkAnalysis?.scoreBreakdown?.engagement}
                    variant="determinate"
                  />
                </Box>

                <Box>
                  <Box
                    sx={{
                      justifyContent: 'space-between',
                      display: 'flex',
                      mb: 1,
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: 14,
                      }}
                    >
                      Reach
                    </Typography>
                    <Typography
                      sx={{
                        fontWeight: 500,
                        fontSize: 14,
                      }}
                      color={NewColors().textSecondary}
                    >
                      {singleArtworkValuationData.socialNetworkAnalysis?.scoreBreakdown?.reach}/100
                    </Typography>
                  </Box>

                  <LinearProgress
                    sx={{
                      '& .MuiLinearProgress-bar': {
                        backgroundColor: NewColors().alternativeColor,
                      },
                      backgroundColor: NewColors().borderColor,
                      borderRadius: 4,
                      height: 8,
                    }}
                    value={singleArtworkValuationData.socialNetworkAnalysis?.scoreBreakdown?.reach}
                    variant="determinate"
                  />
                </Box>

                <Box>
                  <Box
                    sx={{
                      justifyContent: 'space-between',
                      display: 'flex',
                      mb: 1,
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: 14,
                      }}
                    >
                      Activity
                    </Typography>
                    <Typography
                      sx={{
                        fontWeight: 500,
                        fontSize: 14,
                      }}
                      color={NewColors().textSecondary}
                    >
                      {singleArtworkValuationData.socialNetworkAnalysis?.scoreBreakdown?.activity}/100
                    </Typography>
                  </Box>

                  <LinearProgress
                    sx={{
                      '& .MuiLinearProgress-bar': {
                        backgroundColor: NewColors().alternativeColor,
                      },
                      backgroundColor: NewColors().borderColor,
                      borderRadius: 4,
                      height: 8,
                    }}
                    value={singleArtworkValuationData.socialNetworkAnalysis?.scoreBreakdown?.activity}
                    variant="determinate"
                  />
                </Box>
              </Box>
            </Box>

            <Box sx={{ width: isMobile ? '100%' : '65%' }}>
              <Box
                sx={{
                  ...BoxShadowStyles,
                  backgroundColor: NewColors().cardBackground,
                  padding: isMobile ? '12px' : '24px',
                  position: 'relative',
                }}
              >
                <Box sx={{ justifyContent: 'space-between', alignItems: 'flex-start', display: 'flex' }}>
                  <Box sx={{ display: 'flex', gap: '8px' }}>
                    <Box
                      sx={{
                        backgroundColor: NewColors().invalid,
                        justifyContent: 'center',
                        alignItems: 'center',
                        borderRadius: '50%',
                        display: 'flex',
                        padding: '4px',
                        height: '22px',
                        width: '22px',
                      }}
                    >
                      <InstagramLogoIcon color="white" size={14} />
                    </Box>

                    <Box sx={{ flexDirection: 'column', display: 'flex' }}>
                      <Typography
                        sx={{
                          fontWeight: 600,
                          fontSize: 16,
                        }}
                      >
                        Instagram
                      </Typography>
                      {singleArtworkValuationData.socialNetworkAnalysis?.instagram?.url && (
                        <Link
                          style={{
                            textDecoration: 'none',
                            alignItems: 'center',
                            width: 'max-content',
                            display: 'flex',
                            gap: '6px',
                          }}
                          to={singleArtworkValuationData.socialNetworkAnalysis?.instagram?.url}
                          target="_blank"
                        >
                          <Typography
                            sx={{
                              '&: hover': {
                                textDecoration: 'underline',
                              },
                              width: 'max-content',

                              fontWeight: 500,

                              fontSize: 14,
                            }}
                            color={NewColors().invalid}
                          >
                            {singleArtworkValuationData.socialNetworkAnalysis?.instagram?.username}
                          </Typography>
                          <ArrowRightIcon color={NewColors().invalid} size={16} />
                        </Link>
                      )}
                    </Box>
                  </Box>
                  {singleArtworkValuationData.socialNetworkAnalysis?.instagram?.url && (
                    <Box
                      sx={{
                        backgroundColor: NewColors().alternativeColor + 10,
                        position: 'absolute',
                        borderRadius: '10px',
                        padding: '2px 8px',
                        right: '24px',
                        top: '24px',
                      }}
                    >
                      <Typography
                        sx={{
                          fontWeight: 400,
                          fontSize: 12,
                        }}
                        color={NewColors().alternativeColor}
                      >
                        Active
                      </Typography>
                    </Box>
                  )}
                </Box>
                {singleArtworkValuationData.socialNetworkAnalysis?.instagram?.url ? (
                  <Box
                    sx={{
                      justifyContent: isMobile ? 'space-evenly' : 'space-between',
                      alignItems: 'center',
                      display: 'flex',
                      width: '100%',
                      gap: '12px',
                      mt: '12px',
                    }}
                  >
                    <Box
                      sx={{
                        justifyContent: 'center',
                        ...BoxShadowStyles,
                        backgroundColor: NewColors().mineBackground,
                        flexDirection: 'column',
                        alignItems: 'center',
                        padding: '16px',
                        display: 'flex',
                        width: '32%',
                      }}
                    >
                      <Typography
                        sx={{
                          fontWeight: 700,
                          fontSize: 20,
                        }}
                      >
                        {singleArtworkValuationData.socialNetworkAnalysis?.instagram?.followers}
                      </Typography>
                      <Typography
                        sx={{
                          fontWeight: 600,
                          fontSize: 10,
                        }}
                        color={NewColors().textSecondary}
                      >
                        Followers
                      </Typography>
                    </Box>

                    <Box
                      sx={{
                        justifyContent: 'center',
                        flexDirection: 'column',
                        ...BoxShadowStyles,
                        backgroundColor: NewColors().mineBackground,
                        alignItems: 'center',
                        padding: '16px',
                        display: 'flex',
                        width: '32%',
                      }}
                    >
                      <Typography
                        sx={{
                          fontWeight: 700,
                          fontSize: 20,
                        }}
                      >
                        {singleArtworkValuationData.socialNetworkAnalysis?.instagram?.following}
                      </Typography>
                      <Typography
                        sx={{
                          fontWeight: 600,
                          fontSize: 10,
                        }}
                        color={NewColors().textSecondary}
                      >
                        Following
                      </Typography>
                    </Box>

                    <Box
                      sx={{
                        justifyContent: 'center',
                        flexDirection: 'column',
                        ...BoxShadowStyles,
                        backgroundColor: NewColors().mineBackground,
                        alignItems: 'center',
                        padding: '16px',
                        display: 'flex',
                        width: '32%',
                      }}
                    >
                      <Typography
                        sx={{
                          fontWeight: 700,
                          fontSize: 20,
                        }}
                      >
                        {singleArtworkValuationData.socialNetworkAnalysis?.instagram?.posts}
                      </Typography>
                      <Typography
                        sx={{
                          fontWeight: 600,
                          fontSize: 10,
                        }}
                        color={NewColors().textSecondary}
                      >
                        Posts
                      </Typography>
                    </Box>
                  </Box>
                ) : (
                  <Box
                    sx={{
                      border: `1px solid ${NewColors().invalid}`,
                      justifyContent: 'center',
                      flexDirection: 'column',
                      alignItems: 'center',
                      borderRadius: '16px',
                      padding: '16px',
                      display: 'flex',
                      width: '100%',
                      mt: '18px',
                    }}
                  >
                    <Typography
                      sx={{
                        fontWeight: 400,
                        fontSize: 18,
                      }}
                      color={NewColors().invalid}
                    >
                      No Information
                    </Typography>
                  </Box>
                )}
              </Box>

              <Box
                sx={{
                  ...BoxShadowStyles,
                  backgroundColor: NewColors().cardBackground,
                  padding: isMobile ? '12px' : '24px',
                  position: 'relative',
                  mt: '16px',
                }}
              >
                <Box sx={{ justifyContent: 'space-between', alignItems: 'flex-start', display: 'flex' }}>
                  <Box sx={{ display: 'flex', gap: '16px' }}>
                    <Box
                      sx={{
                        backgroundColor: '#155DFC',
                        justifyContent: 'center',
                        alignItems: 'center',
                        borderRadius: '50%',
                        display: 'flex',
                        padding: '4px',
                        height: '22px',
                        width: '22px',
                      }}
                    >
                      <FacebookLogoIcon color="white" size={16} />
                    </Box>

                    <Box sx={{ flexDirection: 'column', display: 'flex' }}>
                      <Typography
                        sx={{
                          fontWeight: 600,
                          fontSize: 16,
                        }}
                      >
                        Facebook
                      </Typography>
                      {singleArtworkValuationData.socialNetworkAnalysis?.facebook?.url && (
                        <Link
                          style={{
                            textDecoration: 'none',
                            alignItems: 'center',
                            width: 'max-content',
                            display: 'flex',
                            gap: '6px',
                          }}
                          to={singleArtworkValuationData.socialNetworkAnalysis?.facebook?.url}
                          target="_blank"
                        >
                          <Typography
                            sx={{
                              '&: hover': {
                                textDecoration: 'underline',
                              },
                              maxWidth: isMobile ? '190px' : '500px',
                              textOverflow: 'ellipsis',

                              whiteSpace: 'nowrap',

                              overflow: 'hidden',
                              color: '#155DFC',
                              fontWeight: 600,
                              fontSize: 14,
                            }}
                          >
                            {singleArtworkValuationData.socialNetworkAnalysis?.facebook?.url}
                          </Typography>
                          <ArrowRightIcon color="#155DFC" size={16} />
                        </Link>
                      )}
                    </Box>
                  </Box>
                  {singleArtworkValuationData.socialNetworkAnalysis?.facebook?.url && (
                    <Box
                      sx={{
                        backgroundColor: NewColors().alternativeColor + 10,
                        position: 'absolute',
                        borderRadius: '10px',
                        padding: '2px 8px',
                        right: '24px',
                        top: '24px',
                      }}
                    >
                      <Typography
                        sx={{
                          fontWeight: 400,
                          fontSize: 12,
                        }}
                        color={NewColors().alternativeColor}
                      >
                        Active
                      </Typography>
                    </Box>
                  )}
                </Box>
                {singleArtworkValuationData.socialNetworkAnalysis?.facebook?.url ? (
                  <Box
                    sx={{
                      justifyContent: 'center',
                      ...BoxShadowStyles,
                      backgroundColor: NewColors().mineBackground,
                      alignItems: 'center',
                      display: 'flex',
                      padding: '24px',
                      width: '100%',
                      gap: '8px',
                      mt: '10px',
                    }}
                  >
                    <CheckCircleIcon color={NewColors().alternativeColor} size={20} />
                    <Typography
                      sx={{
                        fontWeight: 600,
                        fontSize: 14,
                      }}
                      color={NewColors().textSecondary}
                    >
                      Profile verified and active
                    </Typography>
                  </Box>
                ) : (
                  <Box
                    sx={{
                      border: `1px solid #155DFC`,
                      justifyContent: 'center',
                      flexDirection: 'column',
                      alignItems: 'center',
                      borderRadius: '16px',
                      padding: '16px',
                      display: 'flex',
                      width: '100%',
                      mt: '18px',
                    }}
                  >
                    <Typography
                      sx={{
                        color: '#155DFC',
                        fontWeight: 400,
                        fontSize: 18,
                      }}
                    >
                      No Information
                    </Typography>
                  </Box>
                )}
              </Box>

              <Box
                sx={{
                  border: `1px solid ${NewColors().primary}`,
                  backgroundColor: NewColors().primary + 10,
                  borderRadius: '16px',
                  padding: '12px',
                  display: 'flex',
                  mt: '16px',
                  gap: '8px',
                }}
              >
                <PulseIcon color={NewColors().primary} size={16} />
                <Box sx={{ width: 'calc(100% - 30px)' }}>
                  <Typography
                    sx={{
                      fontWeight: 500,
                      fontSize: 14,
                    }}
                  >
                    Analysis Summary
                  </Typography>

                  <Box
                    sx={{
                      '& p': {
                        color: `${NewColors().textSecondary} !important`,
                        fontSize: '12px !important',
                        fontWeight: '400',
                      },
                    }}
                    dangerouslySetInnerHTML={{
                      __html: safeHTML(singleArtworkValuationData.socialNetworkAnalysis?.analysis_summary),
                    }}
                  />
                </Box>
              </Box>
            </Box>
          </Box>
        </>
      )}
    </Box>
  );
};
