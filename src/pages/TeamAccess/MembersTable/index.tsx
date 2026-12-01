import { Box } from '@mui/material';

import { TeamMemberType } from '../constants';
import { TableLoader } from './TableLoader';
import { TablePart } from './TablePart';

import { BoxShadowStyles } from '/src/constants';

type Props = {
  setReloadPage: React.Dispatch<React.SetStateAction<boolean>>;
  membersData: [] | TeamMemberType[];
  isTableLoading: boolean;
};

export const MembersTable = ({ isTableLoading, setReloadPage, membersData }: Props) => {
  return (
    <Box
      sx={{
        overflowX: 'auto',
        display: 'flex',
        width: '100%',
        ...BoxShadowStyles,
      }}
    >
      {isTableLoading && <TableLoader />}
      <TablePart setReloadPage={setReloadPage} membersData={membersData} />
    </Box>
  );
};
