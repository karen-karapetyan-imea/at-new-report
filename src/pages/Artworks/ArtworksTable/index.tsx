import { SetStateAction, ChangeEvent, Dispatch } from 'react';
import { Pagination, Box } from '@mui/material';

import { TableLoader } from './TableLoader';
import { TablePart } from './TablePart';

import { useArtyContext } from '/src/Contexts/ArtyContext';
import { BoxShadowStyles } from '/src/constants';
import { enterSx } from '/src/common/motion';

type Props = {
  setPage: Dispatch<SetStateAction<number>>;
  isTableLoading: boolean;
  page: number;
};

export const ArtworksTable = ({ isTableLoading, setPage, page }: Props) => {
  const { artworksData, isMobile } = useArtyContext();

  const handleChange = (event: ChangeEvent<unknown>, value: number) => {
    setPage(value);
  };

  return (
    <>
      <Box
        sx={{
          ...enterSx('fadeUp'),
          position: 'relative',
          overflowY: 'hidden',
          overflowX: 'auto',
          display: 'flex',
          width: '100%',
          ...BoxShadowStyles,
        }}
      >
        {isTableLoading && <TableLoader />}
        <TablePart />
      </Box>

      <Box
        sx={{
          pt: isMobile ? '12px' : '24px',
          justifyContent: 'center',
          alignItems: 'center',
          display: 'flex',
          width: '100%',
          pb: '12px',
        }}
      >
        <Pagination
          count={artworksData?.totalPages}
          onChange={handleChange}
          variant="outlined"
          boundaryCount={2}
          siblingCount={0}
          shape="rounded"
          showFirstButton
          color="primary"
          showLastButton
          size="small"
          page={page}
        />
      </Box>
    </>
  );
};
