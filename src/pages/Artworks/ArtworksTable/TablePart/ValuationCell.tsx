import CircleIcon from '@mui/icons-material/Circle';
import { Typography, Box } from '@mui/material';

import { ValuationSStatusEnum } from '../../constants';

import { useThemeContext } from '/src/Contexts/ThemeContext';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { enterSx, pulseSx } from '/src/common/motion';
import { NewColors } from '/src/globalStyles/colors';

type Props = { valuationStatus: string; artworkId: string; index?: number };

export const ValuationCell = ({ valuationStatus, artworkId, index }: Props) => {
  const { setHoveredArtworkId, hoveredArtworkId } = useArtyContext();
  const { colorMode } = useThemeContext();

  const generateContent = () => {
    switch (valuationStatus) {
      case ValuationSStatusEnum.PENDING:
        return (
          <Box
            sx={{
              backgroundColor: `${NewColors().textSecondary}` + 20,
              justifyContent: 'center',
              alignItems: 'center',
              borderRadius: '10px',
              paddingX: '12px',
              display: 'flex',
              height: '26px',
              gap: '8px',
            }}
          >
            <CircleIcon sx={{ color: NewColors().textSecondary, fontSize: '6px' }} />
            <Typography
              sx={{
                fontWeight: 500,
                fontSize: 14,
              }}
              color={NewColors().textSecondary}
            >
              Not Evaluated
            </Typography>
          </Box>
        );
      case ValuationSStatusEnum.IN_PROGRESS:
      case ValuationSStatusEnum.COMPLETED:
      case ValuationSStatusEnum.FAILED:
        return (
          <Box
            sx={{
              backgroundColor: `${NewColors().primary}` + 20,
              justifyContent: 'center',
              alignItems: 'center',
              borderRadius: '10px',
              paddingX: '12px',
              display: 'flex',
              height: '26px',
              width: '134px',
              gap: '8px',
            }}
          >
            <Box sx={{ ...pulseSx(NewColors().primary), borderRadius: '50%', display: 'flex' }}>
              <CircleIcon sx={{ color: NewColors().primary, fontSize: '6px' }} />
            </Box>
            <Typography
              sx={{
                fontWeight: 500,
                fontSize: 14,
              }}
              color={NewColors().primary}
            >
              Processing
            </Typography>
          </Box>
        );
      case ValuationSStatusEnum.APPROVED:
        return (
          <Box
            sx={{
              backgroundColor: `${NewColors().alternativeColor}` + 20,
              justifyContent: 'center',
              alignItems: 'center',
              borderRadius: '10px',
              paddingX: '12px',
              display: 'flex',
              height: '26px',
              width: '134px',
              gap: '8px',
            }}
          >
            <CircleIcon sx={{ color: NewColors().alternativeColor, fontSize: '6px' }} />
            <Typography
              sx={{
                fontWeight: 500,
                fontSize: 14,
              }}
              color={NewColors().alternativeColor}
            >
              Completed
            </Typography>
          </Box>
        );
      case ValuationSStatusEnum.REJECTED:
        return (
          <Box
            sx={{
              backgroundColor: `${NewColors().invalid}` + 20,
              justifyContent: 'center',
              alignItems: 'center',
              borderRadius: '10px',
              paddingX: '12px',
              display: 'flex',
              height: '26px',
              width: '134px',
              gap: '8px',
            }}
          >
            <CircleIcon sx={{ color: NewColors().invalid, fontSize: '6px' }} />
            <Typography
              sx={{
                fontWeight: 500,
                fontSize: 14,
              }}
              color={NewColors().invalid}
            >
              Rejected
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
        ...enterSx('fadeUp', { index }),
        backgroundColor:
          hoveredArtworkId === artworkId
            ? colorMode === 'dark'
              ? '#2e2f2f46'
              : '#F1F5F9'
            : colorMode === 'dark'
              ? NewColors().cardBackground + 50
              : '',
        borderBottom: `1px solid ${NewColors().borderColor}`,
        transition: 'background-color 0.18s ease',
        justifyContent: 'center',
        alignItems: 'center',
        display: 'flex',
        height: '70px',
      }}
      onMouseOver={() => {
        setHoveredArtworkId(artworkId);
      }}
      onMouseLeave={() => {
        setHoveredArtworkId(null);
      }}
    >
      {generateContent()}
    </Box>
  );
};
