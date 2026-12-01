import { ButtonProps, Theme } from '@mui/material';
import { alpha } from '@mui/material/styles';

import { buttonMotion } from './motionOverrides';
import { darkColorScheme } from '../colors';

import { ScrollBarStylesGenerator } from '/src/utils';

const colors = darkColorScheme;

export const darkThemeObject = {
  components: {
    MuiButton: {
      styleOverrides: {
        root: ({ ownerState, theme }: { ownerState: ButtonProps; theme: Theme }) => ({
          '&.Mui-focusVisible': {
            boxShadow: 'none',
          },
          ...buttonMotion,
          textTransform: 'none',
          borderRadius: '10px',
          fontFamily: 'Inter',
          padding: '4px 20px',
          boxShadow: 'none',
          color: 'white',
          ...(ownerState.color === 'primary' && {
            '&.Mui-disabled': {
              backgroundColor: alpha(theme.palette.primary.main, 0.7),
              borderColor: alpha(theme.palette.primary.main, 0.1),
              opacity: '0.6',
              color: 'white',
            },
            '&:hover': {
              backgroundColor: colors.mineBackground,
              color: theme.palette.primary.main,
              boxShadow: 'none',
            },
            border: `1px solid ${theme.palette.primary.main}`,
          }),
          ...(ownerState.color === 'error' && {
            '&.Mui-disabled': {
              backgroundColor: alpha(theme.palette.error.main, 0.6),
              borderColor: alpha(theme.palette.error.main, 0.1),
              color: 'white',
              opacity: '0.6',
            },
            '&:hover': {
              backgroundColor: colors.mineBackground,
              color: theme.palette.error.main,
              boxShadow: 'none',
            },

            border: `1px solid ${theme.palette.error.main}`,
            backgroundColor: theme.palette.error.main,
          }),
          ...(ownerState.color === 'secondary' && {
            '&.Mui-disabled': {
              backgroundColor: alpha(theme.palette.secondary.main, 0.4),
              borderColor: alpha(theme.palette.secondary.main, 0.1),
              opacity: '0.6',
              color: 'white',
            },
            '&:hover': {
              backgroundColor: colors.mineBackground,
              color: theme.palette.secondary.main,
              boxShadow: 'none',
            },
            border: `1px solid ${theme.palette.secondary.main}`,
            backgroundColor: theme.palette.secondary.main,
          }),
          ...(ownerState.color === 'success' && {
            '&.Mui-disabled': {
              backgroundColor: alpha(colors.alternativeColor, 0.4),
              borderColor: alpha(colors.alternativeColor, 0.1),
              opacity: '0.6',
              color: 'white',
            },
            '&:hover': {
              backgroundColor: colors.mineBackground,
              color: colors.alternativeColor,
              boxShadow: 'none',
            },
            border: `1px solid ${colors.alternativeColor}`,
            backgroundColor: colors.alternativeColor,
          }),
          ...(ownerState.color === 'warning' && {
            '&.Mui-disabled': {
              backgroundColor: alpha(colors.warning, 0.4),
              borderColor: alpha(colors.warning, 0.1),
              opacity: '0.6',
              color: 'white',
            },
            '&:hover': {
              backgroundColor: colors.mineBackground,
              color: colors.warning,
              boxShadow: 'none',
            },
            border: `1px solid ${colors.warning}`,
            backgroundColor: colors.warning,
          }),
        }),
      },
      defaultProps: {
        disableRipple: true,
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            '&.Mui-disabled:hover fieldset': {
              borderColor: alpha(colors.borderColor, 0.5),
              transition: 'border-color 0.3s',
              borderWidth: '1px',
            },

            '&:hover fieldset': {
              transition: 'border-color 0.3s',
              borderColor: colors.primary,
              borderWidth: '1px',
            },
            '&.Mui-disabled fieldset': {
              borderColor: alpha(colors.borderColor, 0.5),
              borderWidth: '1px',
            },
            '&.Mui-error fieldset': {
              borderColor: colors.invalid,
              borderWidth: '1px',
            },
            '& fieldset': {
              borderColor: colors.borderColor,
              borderWidth: '1px',
            },
            '& input::placeholder': {
              color: colors.borderColor,
              opacity: 1,
            },
            '&.Mui-focused fieldset': {
              borderWidth: '1px',
            },
            borderRadius: '10px',
          },
          '& label': {
            '&.Mui-disabled': {
              color: alpha(colors.textSecondary, 0.5),
            },
            '&.Mui-error': {
              color: colors.invalid,
            },
          },
          '& .MuiFormHelperText-root .Mui-error': {
            marginLeft: '0px !important',
            color: colors.invalid,
            fontSize: '10px',
          },
          '& .MuiFormHelperText-root ': {
            marginLeft: '0px !important',
            fontSize: '10px',
          },
        },
      },
    },
    MuiFormControlLabel: {
      styleOverrides: {
        root: {
          '&.Mui-disabled': {
            '&:hover': {
              border: `1px solid ${colors.borderColor}`,
            },
            backgroundColor: colors.borderColor + 50,
          },
          '& .MuiTypography-root': {
            color: colors.textSecondary,
            marginLeft: '4px',
            fontSize: '16px',
          },
          '&:hover': {
            border: `1px solid ${colors.primary}`,
          },
          border: `1px solid ${colors.borderColor}`,
          transition: 'border-color 0.3s',
          borderRadius: '10px',
          paddingRight: '8px',
          fontFamily: 'Inter',
          paddingLeft: '6px',
          height: '40px',
          margin: '0px',
        },
      },
    },
    MuiSelect: {
      styleOverrides: {
        root: {
          '&.MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': {
            border: 0,
          },
          '&.MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline': {
            border: 0,
          },
          '&:hover': { border: `1px solid ${colors.primary}` },
          '.MuiOutlinedInput-notchedOutline': { border: 0 },
          border: `1px solid ${colors.borderColor}`,
          transition: 'border-color 0.3s',
          borderRadius: '10px',
          boxShadow: 'none',
          fontSize: '16px',
          height: '40px',
          width: '100%',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          '&.MuiMenu-paper': {
            ...ScrollBarStylesGenerator('', '250px'),
            boxShadow: '0px 0px 10px 0px #6b728038',
            borderRadius: '12px',
            paddingRight: '0px',
            marginTop: '4px',
          },
          '&.MuiAutocomplete-paper': {
            '& .MuiAutocomplete-listbox': {
              ...ScrollBarStylesGenerator('', '250px'),
            },
          },
          backgroundColor: colors.cardBackground,
        },
      },
    },
    MuiPickersOutlinedInput: {
      styleOverrides: {
        root: {
          '&:hover .MuiPickersOutlinedInput-notchedOutline': {
            border: `1px solid ${colors.primary}`,
          },

          '& .MuiPickersOutlinedInput-notchedOutline': {
            border: `1px solid ${colors.borderColor}`,
          },

          '&.Mui-focused .MuiPickersOutlinedInput-notchedOutline': {
            borderColor: colors.invalid,
          },
          borderRadius: '10px',
          height: '40px',
        },
      },
    },
    MuiDataGrid: {
      styleOverrides: {
        root: {
          '& .MuiDataGrid-columnHeaders': {
            backgroundColor: colors.dividerColor,
            border: 'none',
          },
          '& .MuiDataGrid-virtualScroller': {
            ...ScrollBarStylesGenerator('', '350px', '', true),
          },
          border: 'none',
        },
      },
    },
    MuiBadge: {
      styleOverrides: {
        root: {
          '& .MuiBadge-badge': {
            border: `1px solid ${colors.borderColor}`,
            color: colors.textPrimary,
            minWidth: 0,
            fontSize: 9,
            height: 14,
            width: 14,
            right: 8,
            top: 12,
          },
        },
      },
    },
    MuiCheckbox: {
      styleOverrides: {
        root: {
          '&.MuiCheckbox-root': {
            '&:hover': {
              backgroundColor: 'transparent',
            },
            marginLeft: '0px',
            padding: '0px',
          },
          margin: '0px',
        },
      },
    },
    MuiTypography: {
      styleOverrides: {
        root: {
          color: colors.textPrimary,
          fontFamily: 'Inter',
        },
      },
    },
    MuiToolbar: {
      styleOverrides: {
        root: {
          backgroundColor: colors.dividerColor,
        },
      },
    },
    MuiTab: {
      styleOverrides: {
        root: {
          textTransform: 'none',
        },
      },
    },
  },
  palette: {
    background: {
      default: colors.mineBackground,
      paper: colors.cardBackground,
    },
    text: {
      secondary: colors.textSecondary,
      primary: colors.textPrimary,
    },
    secondary: {
      main: colors.secondary,
    },
    alternativeColor: colors.alternativeColor,
    blockBackground: colors.blockBackground,
    primary: { main: colors.primary },
    borderColor: colors.borderColor,
    error: { main: colors.invalid },
    divider: colors.dividerColor,
    warningColor: colors.warning,
  },
};
