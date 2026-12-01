import { CheckCircleIcon, CheckIcon, MinusIcon, InfoIcon } from '@phosphor-icons/react';
import { Typography, Box } from '@mui/material';

import { IsUnknownArtistBlock } from '../UI/IsUnknownArtistBlock';
import { SectionHeader } from '../UI/SectionHeader';

import { useSingleArtworkContext } from '/src/Contexts/SingleArtworkContext';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { inSectionSx } from '/src/common/motion';
import { BoxShadowStyles } from '/src/constants';

type Props = {
  isUnknownArtist: boolean;
};

export const SignalsSummary = ({ isUnknownArtist }: Props) => {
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
      <SectionHeader
        description="Value Support, Pricing Context And Execution Considerations"
        title="13. Artwork Market Signals Summary"
      />
      {isUnknownArtist ? (
        <IsUnknownArtistBlock />
      ) : (
        <>
          <Box
            sx={{
              flexDirection: isMobile ? 'column' : 'row',
              padding: isMobile ? '12px' : '24px',
              display: 'flex',
              width: '100%',
              gap: '24px',
            }}
          >
            <Box sx={{ width: isMobile ? '100%' : '50%', flexDirection: 'column', display: 'flex' }}>
              <Box
                sx={{
                  backgroundColor: NewColors().alternativeColor + 20,
                  borderRadius: '16px 16px 0 0',
                  flexDirection: 'column',
                  display: 'flex',
                  padding: '12px',
                }}
              >
                <Box sx={{ alignItems: 'center', display: 'flex', gap: '6px' }}>
                  <CheckIcon color={NewColors().alternativeColor} size={20} />
                  <Typography
                    sx={{
                      fontSize: isMobile ? 16 : 18,
                      fontWeight: 600,
                    }}
                  >
                    Positive Signals
                  </Typography>
                </Box>
                <Typography
                  sx={{
                    fontSize: 12,
                    pl: '26px',
                  }}
                  color={NewColors().textSecondary}
                >
                  Factors strengthening long-term positioning
                </Typography>
              </Box>
              {singleArtworkValuationData.marketSignal?.positive_signals.map(
                (item: string, index: number) => {
                  return (
                    <Box
                      sx={{
                        ...inSectionSx('slideRight', { delay: 0.35, index }),
                        borderBottom: `1px solid ${NewColors().borderColor}`,
                        padding: isMobile ? '8px' : '16px',
                        alignItems: 'center',
                        display: 'flex',
                        gap: '8px',
                      }}
                      key={item}
                    >
                      <CheckCircleIcon
                        color={NewColors().alternativeColor}
                        size={isMobile ? 18 : 22}
                        weight="fill"
                      />
                      <Typography
                        sx={{
                          fontWeight: isMobile ? 400 : 500,
                          fontSize: isMobile ? 12 : 14,
                          width: 'calc(100% - 24px)',
                        }}
                        component={'span'}
                      >
                        {item}
                      </Typography>
                    </Box>
                  );
                },
              )}
            </Box>

            <Box
              sx={{ width: isMobile ? '100%' : '50%', flexDirection: 'column', display: 'flex', gap: '16px' }}
            >
              <Box
                sx={{
                  backgroundColor: NewColors().invalid + 20,
                  borderRadius: '16px 16px 0 0',
                  flexDirection: 'column',
                  display: 'flex',
                  padding: '12px',
                }}
              >
                <Box sx={{ alignItems: 'center', display: 'flex', gap: '6px' }}>
                  <MinusIcon color={NewColors().invalid} size={20} />
                  <Typography
                    sx={{
                      fontSize: isMobile ? 16 : 18,
                      fontWeight: 600,
                    }}
                  >
                    Potential Risks
                  </Typography>
                </Box>
                <Typography
                  sx={{
                    fontSize: 12,
                    pl: '26px',
                  }}
                  color={NewColors().textSecondary}
                >
                  Known market mechanics affecting transactions
                </Typography>
              </Box>
              {singleArtworkValuationData.marketSignal?.potential_risks.map((item: string, index: number) => {
                return (
                  <Box
                    sx={{
                      ...inSectionSx('slideLeft', { delay: 0.35, index }),
                      borderBottom: `1px solid ${NewColors().borderColor}`,
                      padding: isMobile ? '8px' : '16px',
                      alignItems: 'center',
                      display: 'flex',
                      gap: '8px',
                    }}
                    key={item}
                  >
                    <InfoIcon color={NewColors().invalid} size={isMobile ? 18 : 22} weight="fill" />
                    <Typography
                      sx={{
                        fontWeight: isMobile ? 400 : 500,
                        fontSize: isMobile ? 12 : 14,
                        width: 'calc(100% - 24px)',
                      }}
                      component={'span'}
                    >
                      {item}
                    </Typography>
                  </Box>
                );
              })}
            </Box>
          </Box>

          <Box sx={{ padding: isMobile ? '12px' : '24px', display: 'flex', width: '100%' }}>
            <Box
              sx={{
                border: `1px solid ${NewColors().primary}`,
                backgroundColor: NewColors().primary + 10,
                padding: isMobile ? '12px' : '16px',
                borderRadius: '16px',
                display: 'flex',
                width: '100%',
                gap: '8px',
              }}
            >
              <CheckCircleIcon color={NewColors().primary} size={22} />
              <Typography
                sx={{
                  width: 'calc(100% - 24px)',
                  fontWeight: 400,
                  fontSize: 12,
                }}
                color={NewColors().textSecondary}
                component={'span'}
              >
                Pricing signals reflect verified institutional references and market structure, not
                speculative resale assumptions. Valuation is provided on the assumption that the artwork is
                authentic and free of material title or provenance issues. Authentication, provenance
                verification, and ownership validation can be conducted separately through ArtyTraders
                Verification Services.
              </Typography>
            </Box>
          </Box>
        </>
      )}
    </Box>
  );
};
