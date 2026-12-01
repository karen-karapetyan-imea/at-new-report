import { Typography, Box } from '@mui/material';

import { ArtworksDataType } from '../../constants';
import { ValuationCell } from './ValuationCell';
import { ActionsCell } from './ActionsCell';
import { TableCell } from './TableCell';

import { useThemeContext } from '/src/Contexts/ThemeContext';
import { useArtyContext } from '/src/Contexts/ArtyContext';
import { NewColors } from '/src/globalStyles/colors';
import { enterSx } from '/src/common/motion';

type Props = {
  columnData: {
    headerName: string;
    width: string;
    field: string;
  };
  artworksData: ArtworksDataType | null;
};

export const TableColum = ({ artworksData, columnData }: Props) => {
  const { setHoveredArtworkId, hoveredArtworkId, isMobile } = useArtyContext();
  const { colorMode } = useThemeContext();

  return (
    <Box
      sx={{
        width: isMobile ? '180px' : columnData.width,
        flexDirection: 'column',
        height: '100%',
        flexShrink: 0,
      }}
    >
      <Box
        sx={{
          backgroundColor: colorMode === 'dark' ? NewColors().mineBackground : NewColors().blockBackground,
          justifyContent: 'center',
          alignItems: 'center',
          display: 'flex',
          height: '40px',
        }}
      >
        <Typography
          sx={{
            fontWeight: 700,
            fontSize: 12,
          }}
          color={NewColors().textSecondary}
        >
          {columnData.headerName}
        </Typography>
      </Box>
      {artworksData?.items.map((artwork, index) => {
        return columnData.field === 'valuationStatus' ? (
          <ValuationCell
            valuationStatus={artwork.valuationStatus}
            artworkId={artwork.id}
            key={artwork.id}
            index={index}
          />
        ) : columnData.field === 'actions' ? (
          <Box
            sx={{
              ...enterSx('fadeUp', { index }),
              backgroundColor:
                hoveredArtworkId === artwork.id
                  ? colorMode === 'dark'
                    ? '#2e2f2f46'
                    : '#F1F5F9'
                  : colorMode === 'dark'
                    ? NewColors().cardBackground + 50
                    : '',
              transition: 'background-color 0.18s ease',
              display: 'flex',
              height: '70px',
            }}
            onMouseOver={() => {
              setHoveredArtworkId(artwork.id);
            }}
            onMouseLeave={() => {
              setHoveredArtworkId(null);
            }}
            key={artwork?.id}
          >
            <ActionsCell artwork={artwork} key={artwork.id} />
          </Box>
        ) : (
          <Box
            sx={{
              ...enterSx('fadeUp', { index }),
              backgroundColor:
                hoveredArtworkId === artwork.id
                  ? colorMode === 'dark'
                    ? '#2e2f2f46'
                    : '#F1F5F9'
                  : colorMode === 'dark'
                    ? NewColors().cardBackground + 50
                    : '',
              transition: 'background-color 0.18s ease',
              display: 'flex',
              height: '70px',
            }}
            onMouseOver={() => {
              setHoveredArtworkId(artwork.id);
            }}
            onMouseLeave={() => {
              setHoveredArtworkId(null);
            }}
            key={artwork?.id}
          >
            <TableCell
              content={artwork[columnData.field as keyof typeof artwork]}
              field={columnData.field}
              key={artwork.id}
            />
          </Box>
        );
      })}
    </Box>
  );
};
