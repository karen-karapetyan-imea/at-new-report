import { Box } from '@mui/material';

import { SingleVerificationType, TableColumns } from '../../constants';
import { TableColum } from './TableColum';

import { BoxShadowStyles } from '/src/constants';

type Props = { verificationsItems: SingleVerificationType[] };

export const VerificationsTable = ({ verificationsItems }: Props) => {
  return (
    <Box
      sx={{
        flexDirection: 'column',
        display: 'flex',
        width: '100%',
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
                verificationsItems={verificationsItems}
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
