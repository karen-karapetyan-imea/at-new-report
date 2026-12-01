import { InfoIcon } from '@phosphor-icons/react';
import { Typography, Box } from '@mui/material';

import { IsUnknownArtistBlock } from './UI/IsUnknownArtistBlock';
import { usd } from './ValuationBrief/format';
import { SectionHeader } from './UI/SectionHeader';

import { AnimatedNumber, ConfidenceBar, DURATION, enterSx } from '/src/common/motion';
import { useSingleArtworkContext } from '/src/Contexts/SingleArtworkContext';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { BoxShadowStyles } from '/src/constants';

type Props = {
  isUnknownArtist: boolean;
  id?: string;
};

export const PriceSection = ({ isUnknownArtist, id }: Props) => {
  const { singleArtworkValuationData } = useSingleArtworkContext();
  const { isMobile } = useArtyContext();
  const { finalPriceEstimate, priceEstimate } = singleArtworkValuationData;
  const confidence = finalPriceEstimate?.confidence_score ?? priceEstimate?.confidence_score;
  const low = Number(priceEstimate?.low_usd);
  const high = Number(priceEstimate?.high_usd);
  const range = finalPriceEstimate?.price_range || (low > 0 && high > 0 ? `${usd(low)} - ${usd(high)}` : '–');

  return (
    <Box
      id={id}
      sx={{
        flexDirection: 'column',
        display: 'flex',
        ...BoxShadowStyles,
        backgroundColor: NewColors().mineBackground,
        width: isMobile ? '100%' : '50%',
      }}
    >
      <SectionHeader title="Price Valuation" />
      {isUnknownArtist ? (
        <IsUnknownArtistBlock />
      ) : (
        <Box
          sx={{
            padding: isMobile ? '12px' : '0px 24px 24px 24px',
            flexDirection: 'column',
            display: 'flex',
            width: '100%',
          }}
        >
          <Box
            sx={{
              flexDirection: isMobile ? 'column' : 'row',
              display: 'flex',
              width: '100%',
              gap: '16px',
            }}
          >
            <Box
              sx={{
                ...BoxShadowStyles,
                backgroundColor: NewColors().cardBackground,
                width: isMobile ? '100%' : '55%',
                flexDirection: 'column',
                alignItems: 'center',
                padding: '12px',
                display: 'flex',
                gap: '6px',
              }}
            >
              <Typography
                sx={{
                  fontWeight: 500,
                  fontSize: 12,
                }}
                color={NewColors().textSecondary}
              >
                Estimated Market Valuation
              </Typography>
              <Typography
                sx={[
                  {
                    fontSize: isMobile ? 28 : 48,
                    fontWeight: 700,
                  },
                  enterSx('scaleIn', { duration: DURATION.modal }),
                ]}
                color={NewColors().primary}
              >
                {finalPriceEstimate?.final_price_formatted || priceEstimate?.estimated_value || '–'}
              </Typography>
              {confidence != null && Number.isFinite(Number(confidence)) && (
                <Box
                  sx={{
                    background: NewColors().alternativeColor + 20,
                    borderRadius: '10px',
                    position: 'relative',
                    padding: '6px 12px',
                    overflow: 'hidden',
                  }}
                >
                  <Typography
                    sx={{
                      fontWeight: 600,
                      fontSize: 12,
                    }}
                    color={NewColors().alternativeColor}
                  >
                    AT CONFIDENCE:{' '}
                    <AnimatedNumber
                      value={Number(confidence)}
                    />
                    %
                  </Typography>
                  <ConfidenceBar
                    percent={Number(confidence)}
                  />
                </Box>
              )}
            </Box>

            <Box
              sx={{
                backgroundColor: NewColors().cardBackground,
                width: isMobile ? '100%' : '45%',
                padding: isMobile ? '12px' : '',
                gap: isMobile ? '8px' : '16px',
                justifyContent: 'center',
                flexDirection: 'column',
                display: 'flex',
                ...BoxShadowStyles,
              }}
            >
              <Box
                sx={{
                  flexDirection: 'column',
                  alignItems: 'center',
                  display: 'flex',
                  width: '100%',
                }}
              >
                <Typography
                  sx={{
                    fontWeight: 700,
                    fontSize: 10,
                  }}
                  color={NewColors().textSecondary}
                >
                  Most Likely Range
                </Typography>
                <Typography
                  sx={{
                    fontWeight: 700,
                    fontSize: 16,
                  }}
                >
                  {range}
                </Typography>
              </Box>
            </Box>
          </Box>

          <Box
            sx={{
              padding: isMobile ? '8px 12px' : '16px 20px',
              border: `1px solid ${NewColors().primary}`,
              backgroundColor: NewColors().primary + 10,
              borderRadius: '16px',
              display: 'flex',
              width: '100%',
              gap: '8px',
              mt: '16px',
            }}
          >
            <InfoIcon color={NewColors().textPrimary} size={14} />
            <Box sx={{ flexDirection: 'column', display: 'flex', width: '90%' }}>
              <Typography
                sx={{
                  fontSize: isMobile ? 8 : 12,
                  fontWeight: 600,
                }}
                color={NewColors().textPrimary}
              >
                Important Valuation Note
              </Typography>
              <Typography
                sx={{
                  fontSize: isMobile ? 8 : 12,
                  fontWeight: 400,
                }}
                color={NewColors().textSecondary}
              >
                This valuation represents the current market-consistent price based on verified data and
                comparable sales. It does not limit the artist's ability to sell the artwork for a higher or
                lower amount - rather, it reflects the fair and liquid market value, meaning a potential buyer
                could reasonably acquire this work at this price point in the current market conditions. This
                valuation assumes the artwork is original and authentic. Authentication and provenance
                verification can be conducted separately through ArtyTraders Verification Services.
              </Typography>
            </Box>
          </Box>
        </Box>
      )}
    </Box>
  );
};
