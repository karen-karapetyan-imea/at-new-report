import { Typography, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';

import { SingleVerificationType } from '../../constants';
import { ArtworkCell } from './ArtworkCell';
import { StatusCell } from './StatusCell';
import { ActionCell } from './ActionCell';
import { SaleCell } from './SaleCell';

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
  verificationsItems: SingleVerificationType[];
};

export const TableColum = ({ verificationsItems, columnData }: Props) => {
  const { colorMode } = useThemeContext();
  const { setHoveredArtworkId, hoveredArtworkId, isMobile } = useArtyContext();

  const navigate = useNavigate();

  const handleOpenTransaction = (id: string) => {
    navigate(`/verifications/transaction/${id}`);
  };

  return (
    <Box
      sx={{
        width: isMobile
          ? columnData.headerName === 'ARTWORK'
            ? '324px'
            : columnData.headerName === 'SALE'
              ? '240px'
              : '180px'
          : columnData.width,
        flexDirection: 'column',
        height: '100%',
      }}
    >
      <Box
        sx={{
          backgroundColor: colorMode === 'dark' ? NewColors().mineBackground : NewColors().blockBackground,
          pl: columnData.headerName === 'ARTWORK' ? '24px' : '0',
          borderBottom: `1px solid ${NewColors().borderColor}`,
          alignItems: 'center',
          display: 'flex',
          height: '42px',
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
      {verificationsItems.map((verification, index) => {
        return (
          <Box
            sx={{
              ...enterSx('fadeUp', { index }),
              backgroundColor:
                hoveredArtworkId === verification.id
                  ? colorMode === 'dark'
                    ? '#2e2f2f46'
                    : '#F1F5F9'
                  : colorMode === 'dark'
                    ? NewColors().cardBackground + 50
                    : '',
              borderBottom:
                index === verificationsItems.length - 1 ? '' : `1px solid ${NewColors().borderColor}`,
              cursor: verification.status === 'DRAFT' ? 'default' : 'pointer',
              display: 'flex',
              height: '96px',
            }}
            onClick={() => {
              if (verification.status === 'DRAFT') {
                return;
              }
              handleOpenTransaction(verification.id);
            }}
            onMouseOver={() => {
              setHoveredArtworkId(verification.id);
            }}
            onMouseLeave={() => {
              setHoveredArtworkId(null);
            }}
            key={verification?.id}
          >
            {columnData.headerName === 'ARTWORK' ? <ArtworkCell verification={verification} /> : null}
            {columnData.headerName === 'SALE' ? <SaleCell verification={verification} /> : null}
            {columnData.headerName === 'STATUS' ? <StatusCell status={verification.status} /> : null}
            {columnData.field === 'actions' ? (
              <ActionCell status={verification.status} id={verification.id} />
            ) : null}
          </Box>
        );
      })}
    </Box>
  );
};
