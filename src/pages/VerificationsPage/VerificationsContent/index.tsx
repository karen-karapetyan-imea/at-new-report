import { Box } from '@mui/material';

import { VerificationsTable } from './VerificationsTable';
import { VerificationsDataType } from '../constants';

import { enterSx } from '/src/common/motion';

type Props = { verificationsData: VerificationsDataType };

export const VerificationsContent = ({ verificationsData }: Props) => {
  return (
    <Box
      sx={{
        ...enterSx('fadeUp'),
        flexDirection: 'column',
        padding: '12px',
        display: 'flex',
      }}
    >
      <VerificationsTable verificationsItems={verificationsData.items} />
    </Box>
  );
};
