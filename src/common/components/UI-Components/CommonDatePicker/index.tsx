import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { alpha, Box } from '@mui/material';
import { Dayjs } from 'dayjs';
import dayjs from 'dayjs';

import { NewColors } from '/src/globalStyles/colors';

type Props = {
  handleSetDate: (argument: Date | null) => void;
  disabled?: boolean;
  date: Date | null;
  width?: string;
};

export const CommonDatePicker = ({ handleSetDate, disabled, width, date }: Props) => {
  const handleChange = (newValue: Dayjs | null) => {
    handleSetDate(newValue ? newValue.toDate() : null);
  };

  const dayjsValue = date ? dayjs(date) : null;

  return (
    <Box
      sx={{
        display: 'flex',
        gap: '10px',
      }}
    >
      <DatePicker
        slotProps={{
          textField: {
            sx: {
              '& .MuiOutlinedInput-root': {
                '&.Mui-disabled:hover fieldset': {
                  borderColor: alpha(NewColors().textSecondary, 0.5),
                  borderWidth: '1px',
                },
                '&.Mui-disabled fieldset': {
                  borderColor: alpha(NewColors().textSecondary, 0.5),
                  borderWidth: '1px',
                },
                '&.Mui-error fieldset': {
                  borderColor: NewColors().primary,
                  borderWidth: '1px',
                },
                '&:hover fieldset': {
                  borderColor: NewColors().primary,
                  borderWidth: '1px',
                },
                '& fieldset': {
                  borderColor: NewColors().textSecondary,
                  borderWidth: '1px',
                },
                '&.Mui-focused fieldset': {
                  borderWidth: '1px',
                },
                width: width || '350px',
                height: '48px',
              },
            },
          },
        }}
        onChange={handleChange}
        format="MM/DD/YYYY"
        disabled={disabled}
        value={dayjsValue}
      />
    </Box>
  );
};
