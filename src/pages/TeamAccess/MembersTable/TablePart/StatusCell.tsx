import CircleIcon from '@mui/icons-material/Circle';
import { Typography, Box } from '@mui/material';

import { useThemeContext } from '/src/Contexts/ThemeContext';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';

type Props = { memberId: number; status: string };

export const StatusCell = ({ memberId, status }: Props) => {
  const { setHoveredArtworkId, hoveredArtworkId } = useArtyContext();
  const { colorMode } = useThemeContext();

  const generateContent = () => {
    switch (status) {
      case 'Expired':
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
              Expired
            </Typography>
          </Box>
        );

      case 'Pending':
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
            <CircleIcon sx={{ color: NewColors().primary, fontSize: '6px' }} />
            <Typography
              sx={{
                fontWeight: 500,
                fontSize: 14,
              }}
              color={NewColors().primary}
            >
              Pending
            </Typography>
          </Box>
        );
      case 'Accepted':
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
              Accepted
            </Typography>
          </Box>
        );
      case 'Declined':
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
              Declined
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
        backgroundColor:
          hoveredArtworkId === memberId
            ? colorMode === 'dark'
              ? '#2e2f2f46'
              : '#F1F5F9'
            : colorMode === 'dark'
              ? NewColors().cardBackground
              : '',
        borderBottom: `1px solid ${NewColors().borderColor}`,
        justifyContent: 'center',
        alignItems: 'center',
        display: 'flex',
        height: '70px',
      }}
      onMouseOver={() => {
        setHoveredArtworkId(memberId);
      }}
      onMouseLeave={() => {
        setHoveredArtworkId(null);
      }}
    >
      {generateContent()}
    </Box>
  );
};
