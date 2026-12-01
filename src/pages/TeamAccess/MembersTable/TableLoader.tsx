import { CircularProgress, Box } from '@mui/material';

import { NewColors } from '/src/globalStyles/colors';

export const TableLoader = () => {
  const loadingContainerStyles = {
    backgroundColor: NewColors().borderColor + 70,
    height: 'calc(100% - 208px)',
    width: 'calc(100% - 74px)',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    borderRadius: '16px',
    display: 'flex',
    zIndex: '2',
  };
  return (
    <Box sx={loadingContainerStyles}>
      <CircularProgress sx={{ color: NewColors().primary }} size={30} />
    </Box>
  );
};
