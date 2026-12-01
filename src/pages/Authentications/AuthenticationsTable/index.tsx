import { Box } from '@mui/material';

import { AuthenticationDataType, TableColumns } from '../constants';
import { TableColum } from './TableColum';

import { BoxShadowStyles } from '/src/constants';
import { enterSx } from '/src/common/motion';

type Props = {
  authenticationData: AuthenticationDataType[] | null;
};

export const AuthenticationsTable = ({ authenticationData }: Props) => {
  return (
    <Box
      sx={{
        ...enterSx('fadeUp'),
        padding: '12px',
      }}
    >
      <Box
        sx={{
          overflowY: 'hidden',
          overflowX: 'auto',
          display: 'flex',
          width: '100%',
          ...BoxShadowStyles,
        }}
      >
        <Box sx={{ minWidth: 'max-content', display: 'flex', height: '100%', width: '100%' }}>
          {TableColumns.map((columnData) => {
            return (
              <TableColum
                authenticationData={authenticationData!}
                columnData={columnData}
                key={columnData.field}
              />
            );
          })}
        </Box>
      </Box>
    </Box>
  );
};
