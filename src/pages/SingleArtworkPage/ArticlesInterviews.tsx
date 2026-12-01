import { CaretDownIcon, CaretUpIcon } from '@phosphor-icons/react';
import { ArrowRightIcon } from '@phosphor-icons/react';
import { Typography, Box } from '@mui/material';
import { Link } from 'react-router-dom';
import { useState } from 'react';

import { IsUnknownArtistBlock } from './UI/IsUnknownArtistBlock';
import { SectionHeader } from './UI/SectionHeader';

import { ExpandableContent } from '/src/common/components/UI-Components/ExpandableContent';
import { useSingleArtworkContext } from '/src/Contexts/SingleArtworkContext';
import { cardHoverSx, inSectionSx } from '/src/common/motion';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';

type Props = {
  isUnknownArtist: boolean;
};

export const ArticlesInterviews = ({ isUnknownArtist }: Props) => {
  const [open, setOpen] = useState(false);

  const { singleArtworkValuationData } = useSingleArtworkContext();
  const { isMobile } = useArtyContext();

  const generateColor = (value: string) => {
    if (value === 'High') return NewColors().alternativeColor;
    if (value === 'Medium') return NewColors().primary;
    if (value === 'Low') return NewColors().invalid;
    return NewColors().textPrimary;
  };

  const handleChange = () => {
    setOpen((prev) => !prev);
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
      <SectionHeader description="Media Intelligence Report" title="5. Articles & interviews" />
      {isUnknownArtist ? (
        <IsUnknownArtistBlock />
      ) : (
        <>
          <Box
            sx={{
              padding: isMobile ? '12px' : '0 24px 24px 24px',
              flexDirection: 'column',
              display: 'flex',
              width: '100%',
            }}
          >
            {singleArtworkValuationData.articlesInterviews?.items?.length > 0 ? (
              <>
                <ExpandableContent
                  open={singleArtworkValuationData.articlesInterviews?.items.length > 3 ? open : true}
                  collapsedSize={3 * (isMobile ? 165 : 168)}
                  duration={1000}
                >
                  <Box
                    sx={{
                      flexDirection: 'column',
                      display: 'flex',
                      width: '100%',
                      gap: '12px',
                    }}
                  >
                    {singleArtworkValuationData.articlesInterviews?.items.map(
                      (
                        item: {
                          description: string;
                          verified: boolean;
                          ref_id: string;
                          access: string;
                          url: string;
                        },
                        index: number,
                      ) => {
                        return (
                          <Box
                            sx={{
                              ...BoxShadowStyles,
                              ...cardHoverSx(),
                              ...inSectionSx('fadeUp', { delay: 0.3, index }),
                              backgroundColor: NewColors().cardBackground,
                              padding: isMobile ? '12px' : '24px',
                              flexDirection: 'column',
                              position: 'relative',
                              display: 'flex',
                              width: '100%',
                              gap: '8px',
                            }}
                            key={item.ref_id}
                          >
                            <Typography
                              sx={{
                                right: isMobile ? '12px' : '24px',
                                top: isMobile ? '12px' : '24px',
                                position: 'absolute',
                                fontWeight: 600,
                                fontSize: 12,
                              }}
                              color={NewColors().alternativeColor}
                            >
                              {item.ref_id}
                            </Typography>

                            <Typography
                              sx={{
                                fontWeight: 500,
                                fontSize: 14,
                              }}
                              color={NewColors().textSecondary}
                            >
                              <Typography
                                sx={{
                                  fontWeight: 700,
                                  fontSize: 14,
                                }}
                                color={NewColors().textSecondary}
                                component={'span'}
                              >
                                {index + 1}.
                              </Typography>{' '}
                              Media Reference
                            </Typography>
                            <Link
                              style={{
                                width: 'calc(100% - 48px)',
                                textDecoration: 'none',
                                alignItems: 'center',
                                display: 'flex',
                                gap: '8px',
                              }}
                              target="_blank"
                              to={item.url}
                            >
                              <Typography
                                sx={{
                                  '&: hover': {
                                    textDecoration: 'underline',
                                  },
                                  maxWidth: isMobile ? '180px' : '800px',

                                  fontSize: isMobile ? 12 : 16,

                                  textOverflow: 'ellipsis',
                                  whiteSpace: 'nowrap',
                                  overflow: 'hidden',
                                  fontWeight: 700,
                                }}
                                color={NewColors().alternativeColor}
                              >
                                {item.url}
                              </Typography>
                              <ArrowRightIcon color={NewColors().alternativeColor} size={22} />
                            </Link>
                            <Typography
                              sx={{
                                backgroundColor: NewColors().blockBackground,
                                fontSize: isMobile ? 10 : 14,
                                ...BoxShadowStyles,
                                padding: '12px',
                                width: '100%',
                              }}
                            >
                              {item.description}
                            </Typography>
                          </Box>
                        );
                      },
                    )}
                  </Box>
                </ExpandableContent>
                {!!singleArtworkValuationData.articlesInterviews?.items.length &&
                  singleArtworkValuationData.articlesInterviews?.items.length > 3 && (
                    <Box
                      sx={{
                        backgroundColor: NewColors().cardBackground,
                        borderRadius: '0 0 16px 16px',
                        justifyContent: 'center',
                        alignItems: 'center',
                        marginTop: '8px',
                        display: 'flex',
                        width: '100%',
                        gap: '8px',
                      }}
                      onClick={handleChange}
                    >
                      <Typography
                        sx={{
                          width: 'max-content',
                          textAlign: 'center',
                          cursor: 'pointer',
                          fontWeight: 400,
                          fontSize: 14,
                          mt: '12px',
                          mb: '12px',
                        }}
                        color={NewColors().primary}
                      >
                        {open ? 'Show Less' : 'Show More'}
                      </Typography>
                      {open ? (
                        <CaretUpIcon color={NewColors().primary} size={18} />
                      ) : (
                        <CaretDownIcon color={NewColors().primary} size={18} />
                      )}
                    </Box>
                  )}
                <Box
                  sx={{
                    justifyContent: 'space-between',
                    paddingTop: '16px',
                    display: 'flex',
                    width: '100%',
                    gap: '16px',
                  }}
                >
                  <Box
                    sx={{
                      ...BoxShadowStyles,
                      backgroundColor: NewColors().cardBackground,
                      height: isMobile ? '52px' : '88px',
                      justifyContent: 'center',
                      flexDirection: 'column',
                      alignItems: 'center',
                      display: 'flex',
                      width: '33%',
                    }}
                  >
                    <Typography
                      sx={{
                        fontWeight: isMobile ? 600 : 700,
                        fontSize: isMobile ? 14 : 24,
                      }}
                      color={NewColors().alternativeColor}
                    >
                      {singleArtworkValuationData.articlesInterviews?.totalCount}
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: isMobile ? 8 : 12,
                        fontWeight: 600,
                      }}
                      color={NewColors().textSecondary}
                    >
                      Articles Found
                    </Typography>
                  </Box>

                  <Box
                    sx={{
                      ...BoxShadowStyles,
                      backgroundColor: NewColors().cardBackground,
                      height: isMobile ? '52px' : '88px',
                      justifyContent: 'center',
                      flexDirection: 'column',
                      alignItems: 'center',
                      display: 'flex',
                      width: '33%',
                    }}
                  >
                    <Typography
                      sx={{
                        fontWeight: isMobile ? 600 : 700,
                        fontSize: isMobile ? 14 : 24,
                      }}
                    >
                      100%
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: isMobile ? 8 : 12,
                        fontWeight: 600,
                      }}
                      color={NewColors().textSecondary}
                    >
                      Verified
                    </Typography>
                  </Box>

                  <Box
                    sx={{
                      height: isMobile ? '52px' : '88px',
                      ...BoxShadowStyles,
                      backgroundColor: NewColors().cardBackground,
                      justifyContent: 'center',
                      flexDirection: 'column',
                      alignItems: 'center',
                      display: 'flex',
                      width: '33%',
                    }}
                  >
                    <Typography
                      sx={{
                        fontWeight: isMobile ? 600 : 700,
                        fontSize: isMobile ? 14 : 24,
                      }}
                      color={generateColor(singleArtworkValuationData.articlesInterviews?.credibility)}
                    >
                      {singleArtworkValuationData.articlesInterviews?.credibility}
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: isMobile ? 8 : 12,
                        fontWeight: 600,
                      }}
                      color={NewColors().textSecondary}
                    >
                      Credibility
                    </Typography>
                  </Box>
                </Box>
              </>
            ) : (
              <Box
                sx={{
                  flexDirection: 'column',
                  display: 'flex',
                  height: '68px',
                  width: '100%',
                }}
              >
                <Box
                  sx={{
                    border: `1px solid ${NewColors().invalid}`,
                    backgroundColor: NewColors().invalid + 20,
                    alignItems: 'center',
                    borderRadius: '16px',
                    display: 'flex',
                    height: '44px',
                    pl: '16px',
                  }}
                >
                  <Typography
                    sx={{
                      fontWeight: 600,
                      fontSize: 14,
                    }}
                    color={NewColors().invalid}
                  >
                    No Information
                  </Typography>
                </Box>
              </Box>
            )}
          </Box>
        </>
      )}
    </Box>
  );
};
