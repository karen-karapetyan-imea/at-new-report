import { Typography, Box } from '@mui/material';

import { AuthenticationDataType } from '../constants';
import { StatusCell } from './StatusCell';
import { ActionCell } from './ActionCell';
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
  authenticationData: AuthenticationDataType[];
};

export const TableColum = ({ authenticationData, columnData }: Props) => {
  const { isMobile } = useArtyContext();
  const { colorMode } = useThemeContext();

  return (
    <Box
      sx={{
        width: isMobile ? (columnData.headerName === 'STATUS' ? '224px' : '180px') : columnData.width,
        flexDirection: 'column',
        height: '100%',
      }}
    >
      <Box
        sx={{
          backgroundColor: colorMode === 'dark' ? NewColors().mineBackground : NewColors().blockBackground,
          borderBottom: `1px solid ${NewColors().borderColor}`,
          justifyContent: 'center',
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
      {authenticationData.map((authentication, index) => {
        return (
          <Box
            sx={{
              ...enterSx('fadeUp', { index }),
              borderBottom:
                index === authenticationData.length - 1 ? '' : `1px solid ${NewColors().borderColor}`,
              backgroundColor: NewColors().cardBackground + 50,
              display: 'flex',
              height: '58px',
            }}
            key={authentication?.id}
          >
            {columnData.field === 'status' ? (
              <StatusCell status={authentication.status} />
            ) : columnData.field === 'actions' ? (
              <ActionCell status={authentication.status} id={authentication.id} />
            ) : (
              <TableCell
                content={authentication[columnData.field as keyof typeof authentication]}
                field={columnData.field}
              />
            )}
          </Box>
        );
      })}
    </Box>
  );
};
