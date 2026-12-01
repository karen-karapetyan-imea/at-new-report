import { Typography, Box } from '@mui/material';
import { format } from 'date-fns';

import { ArtistDataType } from '../../constants';

import { NewColors } from '/src/globalStyles/colors';

type Props = {
  content: ArtistDataType | boolean | never[] | null | number | string;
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
        {typeof content === 'object'
          ? //@ts-ignore
            content?.name
          : field === 'createdAt' && typeof content !== 'boolean'
            ? format(new Date(content), 'MM/dd/yyyy')
            : content}
      </Typography>
    </Box>
  );
};
