import { CaretDownIcon, CaretUpIcon } from '@phosphor-icons/react';
import { Typography, Box } from '@mui/material';
import { Link } from 'react-router-dom';
import { useState } from 'react';

import { IsUnknownArtistBlock } from './UI/IsUnknownArtistBlock';
import { SectionHeader } from './UI/SectionHeader';

import { ExpandableContent } from '/src/common/components/UI-Components/ExpandableContent';
import { useSingleArtworkContext } from '/src/Contexts/SingleArtworkContext';
import { inSectionSx, DURATION } from '/src/common/motion';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';

type Props = {
  isUnknownArtist: boolean;
};

export const ExhibitionHistory = ({ isUnknownArtist }: Props) => {
  const { singleArtworkValuationData } = useSingleArtworkContext();
  const { isMobile } = useArtyContext();
  const [open, setOpen] = useState(false);

  const handleChange = () => {
    setOpen((prev) => !prev);
  };

  return (
    <Box
      sx={{
        backgroundColor: NewColors().mineBackground,
        ...BoxShadowStyles,
        flexDirection: 'column',
        overflow: 'hidden',
        display: 'flex',
        width: '100%',
      }}
    >
      <SectionHeader title="4. Exhibition History" />
      {isUnknownArtist ? (
        <IsUnknownArtistBlock />
      ) : (
        <>
          {singleArtworkValuationData.exhibitions?.items?.length ? (
            <ExpandableContent
              open={singleArtworkValuationData.exhibitions?.items.length > (isMobile ? 2 : 5) ? open : true}
              collapsedSize={(isMobile ? 3 : 6) * (isMobile ? 102 : 45)}
              duration={1000}
            >
              <Box
                sx={{
                  padding: isMobile ? '12px' : '0 24px 24px 24px',
                  flexDirection: 'column',
                  display: 'flex',
                  width: '100%',
                }}
              >
                {singleArtworkValuationData.exhibitions?.items.map(
                  (
                    item: {
                      credibility: string;
                      source_url: string;
                      has_link: boolean;
                      title: string;
                      date?: string;
                    },
                    index: number,
                  ) => {
                    return (
                      <Box
                        sx={{
                          ...inSectionSx('slideRight', { delay: 0.3, index }),
                          borderBottom:
                            index === singleArtworkValuationData.exhibitions?.items.length - 1
                              ? 'none'
                              : `1px solid ${NewColors().borderColor}`,
                          '&:hover': {
                            backgroundColor:
                              'color-mix(in srgb, var(--mui-palette-primary-main) 7%, transparent)',
                          },
                          transition: `background-color ${DURATION.micro}s`,
                          flexDirection: isMobile ? 'column' : 'row',
                          minHeight: isMobile ? '100px' : '45px',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          display: 'flex',
                          paddingY: '8px',
                        }}
                        key={index}
                      >
                        <Box
                          sx={{
                            width: isMobile ? '100%' : 'calc(100% - 220px)',
                            justifyContent: isMobile ? 'space-between' : '',
                            gap: isMobile ? '8px' : '16px',
                            alignItems: 'center',
                            display: 'flex',
                          }}
                        >
                          <Typography
                            sx={{
                              fontSize: isMobile ? 10 : 14,
                              fontWeight: 600,
                              maxWidth: '75%',
                            }}
                          >
                            {index + 1}.{' '}
                            <Typography
                              sx={{
                                fontSize: isMobile ? 10 : 14,
                                fontWeight: 400,
                              }}
                              color={NewColors().textSecondary}
                              component={'span'}
                            >
                              {item.title}
                            </Typography>
                          </Typography>
                          {item.has_link ? (
                            <Link style={{ textDecoration: 'none' }} to={item.source_url} target="_blank">
                              <Box
                                sx={{
                                  '&: hover': {
                                    backgroundColor: NewColors().alternativeColor + 40,
                                  },
                                  backgroundColor: NewColors().alternativeColor + 20,
                                  transition: 'background-color 0.3s',
                                  padding: '2px 10px',
                                  borderRadius: '6px',
                                }}
                              >
                                <Typography
                                  sx={{
                                    width: 'max-content',
                                    fontWeight: 600,
                                    fontSize: 10,
                                  }}
                                  color={NewColors().alternativeColor}
                                >
                                  Link
                                </Typography>
                              </Box>
                            </Link>
                          ) : (
                            <Box
                              sx={{
                                backgroundColor: NewColors().primary + 20,
                                alignItems: 'center',
                                padding: '2px 10px',
                                borderRadius: '6px',
                                display: 'flex',
                                gap: '6px',
                              }}
                            >
                              <Typography
                                sx={{
                                  width: 'max-content',
                                  fontWeight: 600,
                                  fontSize: 10,
                                }}
                                color={NewColors().primary}
                              >
                                Low Credibility
                              </Typography>
                            </Box>
                          )}
                        </Box>
                        <Box
                          sx={{
                            width: isMobile ? '100%' : 'max-content',
                            justifyContent: 'flex-end',
                            display: 'flex',
                          }}
                        >
                          {item.date ? (
                            <Typography
                              sx={{
                                fontWeight: 500,
                                fontSize: 10,
                              }}
                              color={NewColors().alternativeColor}
                            >
                              {item.date}
                            </Typography>
                          ) : null}
                        </Box>
                      </Box>
                    );
                  },
                )}
              </Box>
            </ExpandableContent>
          ) : (
            <Box
              sx={{
                padding: isMobile ? '12px' : '0 24px 24px 24px',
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
          {!!singleArtworkValuationData.exhibitions?.items.length &&
            singleArtworkValuationData.exhibitions?.items.length > (isMobile ? 2 : 5) && (
              <Box
                sx={{
                  backgroundColor: NewColors().cardBackground,
                  justifyContent: 'center',
                  alignItems: 'center',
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
        </>
      )}
    </Box>
  );
};
