import { Typography, Box } from '@mui/material';

import { SectionHeader } from './UI/SectionHeader';

import { useSingleArtworkContext } from '/src/Contexts/SingleArtworkContext';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { ScrollBarStylesGenerator } from '/src/utils';
import { NewColors } from '/src/globalStyles/colors';
import { inSectionSx } from '/src/common/motion';
import { BoxShadowStyles } from '/src/constants';

const levels = [
  { color: NewColors().invalid, label: 'Poor', key: 'Poor' },
  { color: NewColors().warning, label: 'Fair', key: 'Fair' },
  { color: NewColors().primary, label: 'Good', key: 'Good' },
  { color: NewColors().alternativeColor, label: 'Excellent', key: 'Excellent' },
];

const ScoreLegend = ({ activeLevel = 'good' }) => {
  const { isMobile } = useArtyContext();

  const activeIndex = levels.findIndex((l) => l.key === activeLevel);
  const activeColor = levels[activeIndex]?.color;
  const activeLabel = levels[activeIndex]?.label;

  return (
    <Box
      sx={{
        width: isMobile ? 'calc(100% - 90px)' : 'calc(100% - 120px)',
        alignItems: 'center',
        display: 'flex',
        gap: '12px',
      }}
    >
      <Box sx={{ display: 'flex', gap: '4px' }}>
        {levels.map((_, index) => {
          const isActive = index <= activeIndex;

          return (
            <Box
              sx={{
                ...inSectionSx('pop', { delay: 0.5 + index * 0.1 }),
                bgcolor: isActive ? activeColor : NewColors().borderColor,
                height: 9,
                width: 9,
              }}
              key={index}
            />
          );
        })}
      </Box>

      <Typography
        sx={{
          fontWeight: 700,
        }}
        color={activeColor}
      >
        {activeLabel}
      </Typography>
    </Box>
  );
};

export const ArtworkInfoSection = () => {
  const { singleArtworkValuationData } = useSingleArtworkContext();
  const { isMobile } = useArtyContext();

  return (
    <Box
      sx={{
        flexDirection: isMobile ? 'column' : 'row',
        gap: isMobile ? '12px' : '16px',
        display: 'flex',
        width: '100%',
      }}
    >
      <Box
        sx={{
          backgroundColor: NewColors().mineBackground,
          height: isMobile ? 'max-content' : '320px',
          width: isMobile ? '100%' : '50%',
          flexDirection: 'column',
          display: 'flex',
          ...BoxShadowStyles,
          flexShrink0: 0,
        }}
      >
        <SectionHeader title="1. Artwork Details" />

        <Box
          sx={{ paddingX: isMobile ? '12px' : '24px', flexDirection: 'column', display: 'flex', gap: '8px' }}
        >
          <Box
            sx={{
              borderBottom: `1px solid ${NewColors().borderColor}`,
              alignItems: 'center',
              display: 'flex',
              height: '50px',
              width: '100%',
              gap: '16px',
            }}
          >
            <Typography
              sx={{
                width: isMobile ? '90px' : '120px',
                fontWeight: 400,
                fontSize: 14,
              }}
              color={NewColors().textSecondary}
            >
              Medium
            </Typography>
            <Typography
              sx={{
                width: isMobile ? 'calc(100% - 90px)' : 'calc(100% - 120px)',
                fontWeight: isMobile ? 400 : 600,
                fontSize: isMobile ? 14 : 16,
              }}
            >
              {singleArtworkValuationData.artworkDetails?.medium}
            </Typography>
          </Box>

          <Box
            sx={{
              borderBottom: `1px solid ${NewColors().borderColor}`,
              alignItems: 'center',
              display: 'flex',
              height: '50px',
              width: '100%',
              gap: '16px',
            }}
          >
            <Typography
              sx={{
                width: isMobile ? '90px' : '120px',
                fontWeight: 600,
                fontSize: 14,
              }}
              color={NewColors().textSecondary}
            >
              Style
            </Typography>
            <Typography
              sx={{
                width: isMobile ? 'calc(100% - 90px)' : 'calc(100% - 120px)',
                fontWeight: isMobile ? 400 : 600,
                fontSize: isMobile ? 14 : 16,
              }}
            >
              {singleArtworkValuationData.artworkDetails?.style}
            </Typography>
          </Box>

          <Box
            sx={{
              borderBottom: `1px solid ${NewColors().borderColor}`,
              alignItems: 'center',
              display: 'flex',
              height: '50px',
              width: '100%',
              gap: '16px',
            }}
          >
            <Typography
              sx={{
                width: isMobile ? '90px' : '120px',
                fontWeight: 600,
                fontSize: 14,
              }}
              color={NewColors().textSecondary}
            >
              Condition
            </Typography>
            <ScoreLegend activeLevel={singleArtworkValuationData.artworkDetails?.condition} />
          </Box>

          <Box
            sx={{
              borderBottom: `1px solid ${NewColors().borderColor}`,
              alignItems: 'center',
              display: 'flex',
              height: '50px',
              width: '100%',
              gap: '16px',
            }}
          >
            <Typography
              sx={{
                width: isMobile ? '90px' : '120px',
                fontWeight: 600,
                fontSize: 14,
              }}
              color={NewColors().textSecondary}
            >
              Signature
            </Typography>
            <Typography
              sx={{
                width: isMobile ? 'calc(100% - 90px)' : 'calc(100% - 120px)',
                fontWeight: isMobile ? 400 : 600,
                fontSize: isMobile ? 14 : 16,
              }}
            >
              {singleArtworkValuationData.artworkDetails?.signature}
            </Typography>
          </Box>
        </Box>
      </Box>

      <Box
        sx={{
          backgroundColor: NewColors().mineBackground,
          ...BoxShadowStyles,
          height: isMobile ? 'max-content' : '320px',
          width: isMobile ? '100%' : '50%',
          flexDirection: 'column',
          paddingRight: '12px',
          display: 'flex',
          flexShrink0: 0,
        }}
      >
        <SectionHeader description="Visual Analysis & Context" title="2. Artwork Description" />
        <Box
          sx={{
            '& p': {
              color: `${NewColors().textSecondary} !important`,
              fontSize: '14px !important',
              fontWeight: '400',
            },
            '& span': {
              color: `${NewColors().textPrimary} !important`,
            },
            paddingX: isMobile ? '12px' : '24px',
            mb: '12px',
            ...ScrollBarStylesGenerator('220px', '', '8px'),
          }}
          dangerouslySetInnerHTML={{
            __html: singleArtworkValuationData.artworkDescription?.description,
          }}
        />
      </Box>
    </Box>
  );
};
