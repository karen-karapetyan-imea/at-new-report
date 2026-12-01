import { Typography, Box } from '@mui/material';

import { DURATION, floatSx, enterSx } from '/src/common/motion';

const pageWrapperStyles = {
  justifyContent: 'center',
  alignItems: 'center',
  height: '100vh',
  display: 'flex',
  width: '100%',
};

const NotFound = () => {
  return (
    <Box sx={pageWrapperStyles}>
      <Box
        sx={{
          flexDirection: 'column',
          alignItems: 'center',
          display: 'flex',
          opacity: '0.2',
        }}
      >
        <Box sx={floatSx()}>
          <Typography sx={{ fontSize: '120px', display: 'flex', height: '135px' }}>
            {['4', '0', '4'].map((digit, index) => (
              <Box
                sx={enterSx('fadeDown', { duration: DURATION.pop, delay: index * 0.12 })}
                component="span"
                key={index}
              >
                {digit}
              </Box>
            ))}
          </Typography>
        </Box>
        <Typography sx={{ ...enterSx('fadeUp', { duration: DURATION.pop, delay: 0.4 }), fontSize: '30px' }}>
          Page Not Found
        </Typography>
      </Box>
    </Box>
  );
};

export default NotFound;
