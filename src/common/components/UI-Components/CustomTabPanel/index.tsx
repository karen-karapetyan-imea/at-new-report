import { Box } from '@mui/material';

import { enterSx } from '/src/common/motion';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

export const CustomTabPanel = (props: TabPanelProps) => {
  const { children, value, index, ...other } = props;

  return (
    <div
      aria-labelledby={`simple-tab-${index}`}
      id={`simple-tabpanel-${index}`}
      hidden={value !== index}
      role="tabpanel"
      {...other}
    >
      {/* Opacity only: a translate here could flash the scrollbar of the panel's scroller. */}
      {value === index && <Box sx={enterSx('fadeIn')}>{children}</Box>}
    </div>
  );
};
