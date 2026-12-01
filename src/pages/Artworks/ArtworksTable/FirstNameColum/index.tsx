import { Typography, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';

import { ArtworksDataType } from '../../constants';
import { FirstNameCell } from './FirstNameCell';

import { useThemeContext } from '/src/Contexts/ThemeContext';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';

type Props = { artworksData: ArtworksDataType | null };

export const FirstNameColum = ({ artworksData }: Props) => {
  const { setHoveredArtworkId, hoveredArtworkId, isMobile } = useArtyContext();
  const { colorMode } = useThemeContext();

  const navigate = useNavigate();

  const handleGoToArtworkPage = (artworkId: string) => {
    navigate(`/artworks/artwork/${artworkId}`);
  };

  return (
    <Box
      sx={{
        width: isMobile ? '180px' : '180px',
        flexDirection: 'column',
        height: '100%',
        flexShrink: 0,
      }}
    >
      <Box
        sx={{
          backgroundColor: colorMode === 'dark' ? NewColors().mineBackground : NewColors().blockBackground,
          borderRight: `1px solid ${NewColors().borderColor}`,
          justifyContent: 'center',
          alignItems: 'center',
          display: 'flex',
          height: '40px',
          width: '100%',
        }}
      >
        <Typography
          sx={{
            fontWeight: 700,
            fontSize: 12,
          }}
          color={NewColors().textSecondary}
        >
          ARTWORK
        </Typography>
      </Box>
      {artworksData?.items.map((artwork) => {
        return (
          <Box
            sx={{
              backgroundColor:
                hoveredArtworkId === artwork.id
                  ? colorMode === 'dark'
                    ? '#2e2f2f46'
                    : '#F1F5F9'
                  : colorMode === 'dark'
                    ? NewColors().cardBackground + 50
                    : '',
              '&:hover': {
                backgroundColor: NewColors().primary + 20,
              },
              borderBottom: `1px solid ${NewColors().borderColor}`,
              borderRight: `1px solid ${NewColors().borderColor}`,
              transition: 'background-color 0.18s ease',
              justifyContent: 'center',
              alignItems: 'center',
              cursor: 'pointer',
              display: 'flex',
              height: '70px',
              width: '100%',
            }}
            onMouseOver={() => {
              setHoveredArtworkId(artwork.id);
            }}
            onClick={() => {
              handleGoToArtworkPage(artwork.id);
            }}
            onMouseLeave={() => {
              setHoveredArtworkId(null);
            }}
            key={artwork.id}
          >
            <FirstNameCell artwork={artwork} />
          </Box>
        );
      })}
    </Box>
  );
};
