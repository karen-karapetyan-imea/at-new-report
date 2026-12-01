import { Typography, Box } from '@mui/material';
import { format } from 'date-fns';

import { NewColors } from '/src/globalStyles/colors';
import { stringCapitalize } from '/src/utils';

type Props = {
  content: boolean | never[] | null | number | string;
  field: string;
};

export const TableCell = ({ content, field }: Props) => {
  return (
    <Box
      sx={{
        borderBottom: `1px solid ${NewColors().borderColor}`,
        justifyContent: 'center',
        alignItems: 'center',
        display: 'flex',
        width: '100%',
      }}
    >
      <Typography
        sx={{
          textAlign: 'center',
          fontSize: 14,
        }}
        color={NewColors().textPrimary}
      >
        {field === 'joinedAt'
          ? /* @ts-ignore */
            format(new Date(content), 'dd MMM yyyy')
          : typeof content === 'string'
            ? stringCapitalize(content)
            : typeof content === 'boolean'
              ? content
                ? 'Enabled'
                : 'Disabled'
              : content}
      </Typography>
    </Box>
  );
};
