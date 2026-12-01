import { CaretDownIcon, CaretUpIcon } from '@phosphor-icons/react';
import { Typography, Box } from '@mui/material';
import { useState } from 'react';

import { IsUnknownArtistBlock } from './UI/IsUnknownArtistBlock';
import { SectionHeader } from './UI/SectionHeader';

import { ExpandableContent } from '/src/common/components/UI-Components/ExpandableContent';
import { useSingleArtworkContext } from '/src/Contexts/SingleArtworkContext';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';

type Props = {
  isUnknownArtist: boolean;
};

export const ArtistOverview = ({ isUnknownArtist }: Props) => {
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
      <SectionHeader title="3. Artist Overview" />
      {isUnknownArtist ? (
        <IsUnknownArtistBlock />
      ) : (
        <>
          {singleArtworkValuationData.artistOverview?.length ? (
            <ExpandableContent collapsedSize={isMobile ? 250 : 350} duration={1000} open={open}>
              <Box
                sx={{
                  padding: isMobile ? '12px' : '0 24px 24px 24px',
                  flexDirection: 'column',
                  display: 'flex',
                  gap: '8px',
                }}
              >
                {singleArtworkValuationData.artistOverview?.map(
                  (item: { description: string; title: string }, index: number) => {
                    return (
                      <Box sx={{ flexDirection: 'column', display: 'flex' }} key={item.title}>
                        <Box
                          sx={{
                            height: isMobile ? '36px' : '44px',
                            alignItems: 'center',
                            display: 'flex',
                          }}
                        >
                          <Typography
                            sx={{
                              fontSize: isMobile ? 12 : 14,
                              fontWeight: 700,
                            }}
                          >
                            3.{index + 1} {item.title}
                          </Typography>
                        </Box>
                        <Box
                          sx={{
                            '& span': {
                              color: `${NewColors().textSecondary} !important`,
                              fontSize: '14px !important',
                              fontWeight: '400',
                            },
                            '& p': {
                              color: `${NewColors().textSecondary} !important`,
                              fontSize: '14px !important',
                              fontWeight: '400',
                            },
                            '& a': {
                              color: `${NewColors().primary} !important`,
                              fontSize: '14px !important',
                              fontWeight: '500',
                            },
                            '& a:hover': {
                              textDecoration: 'underline !important',
                            },
                          }}
                          dangerouslySetInnerHTML={{
                            __html: item.description,
                          }}
                        />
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
          {singleArtworkValuationData.artistOverview?.length && (
            <Box
              sx={{
                backgroundColor: NewColors().cardBackground,
                justifyContent: 'center',
                alignItems: 'center',
                marginTop: '16px',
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
