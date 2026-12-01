import { Typography, Box } from '@mui/material';
import { format } from 'date-fns';

import { NewColors } from '/src/globalStyles/colors';

type Props = {
  content: null | number | string;
  field: string;
};

export const TableCell = ({ content, field }: Props) => {
  return (
    <Box
      sx={{
        justifyContent: 'center',
        alignItems: 'center',
        paddingX: '12px',
        display: 'flex',
        width: '100%',
      }}
    >
      <Typography
        color={
          field === 'id'
            ? NewColors().textPrimary
            : field === 'saleValue'
              ? NewColors().alternativeColor
              : NewColors().textSecondary
        }
        sx={{
          fontWeight: field === 'saleValue' ? 600 : 400,
          textAlign: 'center',
          fontSize: 14,
        }}
      >
        {field === 'createdAt'
          ? //  @ts-ignore
            format(new Date(content), 'MMMM dd,yyyy')
          : content}
      </Typography>
    </Box>
  );
};
