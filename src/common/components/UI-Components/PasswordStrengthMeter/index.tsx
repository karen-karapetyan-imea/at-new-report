import { Box } from '@mui/material';

import { NewColors } from '/src/globalStyles/colors';

export const PasswordStrengthMeter = ({ password }: { password: string }) => {
  const calculatePasswordStrength = () => {
    if (!password) {
      return 0;
    }

    let strength = 0;
    if (password.length >= 8) {
      strength += 1;
    }

    if (password.match(/[a-z]+/)) {
      strength += 1;
    }
    if (password.match(/[A-Z]+/)) {
      strength += 1;
    }
    if (password.match(/[0-9]+/)) {
      strength += 1;
    }
    if (password.match(/[^a-zA-Z0-9]+/)) {
      strength += 1;
    }
    return strength;
  };

  const strength = calculatePasswordStrength();
  const indicators = [1, 2, 3];

  return (
    <Box sx={{ display: 'flex', width: '100%', gap: '4px', mt: '6px' }}>
      {indicators.map((item) => {
        return (
          <Box
            sx={{
              backgroundColor:
                strength > 0 && strength < 5 && item === 1
                  ? NewColors().invalid
                  : strength === 5 && (item === 1 || item === 2) && password?.length < 12
                    ? NewColors().warning
                    : strength === 5 && password?.length >= 12
                      ? NewColors().alternativeColor
                      : NewColors().borderColor,
              width: 'calc(100% / 3)',
              borderRadius: '4px',
              height: '4px',
            }}
            key={item}
          />
        );
      })}
    </Box>
  );
};
