import { InputAdornment, IconButton, TextField } from '@mui/material';
import { EyeSlashIcon, EyeIcon } from '@phosphor-icons/react';
import { InputProps, SxProps } from '@mui/material';
import { Controller } from 'react-hook-form';
import { useState } from 'react';

import { NewColors } from '/src/globalStyles/colors';

type Props = {
  passwordIconColor?: 'default' | 'info' | 'inherit' | 'primary' | 'secondary' | 'success' | 'warning';
  type?: 'number' | 'password' | 'text';
  slotProps?: { input?: InputProps };
  size?: 'medium' | 'small';
  defaultValue?: string;
  placeholder?: string;
  dataTestId?: string;
  fullWidth?: boolean;
  multiline?: boolean;
  disabled?: boolean;
  autofill?: boolean;
  fieldName: string;
  minRows?: number;
  maxRows?: number;
  label?: string;
  control: any;
  sx?: SxProps;
};

export const TextFieldController = ({
  passwordIconColor = undefined,
  multiline = false,
  fullWidth = true,
  disabled = false,
  autofill = false,
  slotProps = {},
  size = 'small',
  type = 'text',
  minRows = 1,
  placeholder,
  maxRows = 1,
  dataTestId,
  fieldName,
  control,
  label,
  sx,
}: Props) => {
  const [showPassword, setShowPassword] = useState(false);
  const handleClickShowPassword = () => {
    setShowPassword(!showPassword);
  };
  return (
    <Controller
      render={({ field: { onChange, onBlur, value, name }, formState: { errors } }) => {
        return (
          <TextField
            slotProps={{
              input: {
                ...(type === 'password'
                  ? {
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton onClick={handleClickShowPassword} color={passwordIconColor} edge="end">
                            {showPassword ? (
                              <EyeIcon color={NewColors().textSecondary} size={20} />
                            ) : (
                              <EyeSlashIcon color={NewColors().textSecondary} size={20} />
                            )}
                          </IconButton>
                        </InputAdornment>
                      ),
                    }
                  : {}),
                ...slotProps?.input,
              },
              htmlInput: {
                form: {
                  autocomplete: 'off',
                },
                autoComplete: autofill ? '' : 'one-time-code',
                min: type === 'number' ? 1 : undefined,
              },
            }}
            onChange={(e) => {
              let value = e.target.value;
              if (type === 'number') {
                if (Number(value) < 1) value = '';
              }
              onChange(value);
            }}
            onKeyDown={(e) => {
              if (type === 'number' && (e.key === '+' || e.key === '-')) {
                e.preventDefault();
              }
            }}
            helperText={errors[name]?.message?.toString()}
            type={showPassword ? 'text' : type}
            data-test-id={dataTestId}
            placeholder={placeholder}
            error={!!errors[name]}
            fullWidth={fullWidth}
            multiline={multiline}
            value={value || ''}
            disabled={disabled}
            autoComplete="off"
            minRows={minRows}
            maxRows={maxRows}
            onBlur={onBlur}
            label={label}
            size={size}
            sx={sx}
          />
        );
      }}
      control={control}
      name={fieldName}
    />
  );
};
