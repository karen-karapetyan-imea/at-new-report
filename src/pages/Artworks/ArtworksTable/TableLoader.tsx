import { CircularProgress, Box } from '@mui/material';

import { NewColors } from '/src/globalStyles/colors';
import { enterSx } from '/src/common/motion';

export const TableLoader = () => {
  const loadingContainerStyles = {
    ...enterSx('fadeIn', { delay: 0.1 }),
    backgroundColor: NewColors().borderColor + 70,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    borderRadius: '16px',
    display: 'flex',
    height: '100%',
    width: '100% ',
    zIndex: '2',
  };
  return (
    <Box sx={loadingContainerStyles}>
      <CircularProgress sx={{ color: NewColors().primary }} size={30} />
    </Box>
  );
};
