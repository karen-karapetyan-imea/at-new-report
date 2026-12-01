import { DURATION, cssEase, EASE } from '/src/common/motion/tokens';

const microTransition = (...properties: string[]) =>
  properties.map((property) => `${property} ${DURATION.micro}s ${cssEase(EASE.out)}`).join(', ');

const focusRing = '0 0 0 3px color-mix(in srgb, var(--mui-palette-primary-main) 18%, transparent)';

const motionPreferredPress = (scale: number) => ({
  '@media (prefers-reduced-motion: no-preference)': {
    '&:active': { transform: `scale(${scale})` },
  },
});

const sheen =
  'linear-gradient(100deg, transparent 30%, color-mix(in srgb, currentColor 24%, transparent) 50%, transparent 70%)';

/** A band of light that crosses a contained button once each time the pointer enters it. */
const containedSheen = {
  '&.MuiButton-contained:not(.Mui-disabled)': {
    '&::after': {
      transform: 'translateX(-130%)',
      pointerEvents: 'none' as const,
      position: 'absolute' as const,
      background: sheen,
      content: '""',
      inset: 0,
    },
    '@media (hover: hover) and (prefers-reduced-motion: no-preference)': {
      '&:hover::after': { animation: `arty-sheen 0.75s ${cssEase(EASE.out)}` },
    },
    overflow: 'hidden' as const,
  },
};

/** Shared by both themes through MuiButton, whose overrides are functions and cannot be merged. */
export const buttonMotion = {
  ...containedSheen,
  ...motionPreferredPress(0.98),
  transition: microTransition('background-color', 'border-color', 'color', 'transform'),
};

export const themeTransitions = {
  duration: {
    enteringScreen: DURATION.drawer * 1000,
    leavingScreen: DURATION.exit * 1000,
    standard: DURATION.drawer * 1000,
    shorter: DURATION.micro * 1000,
    short: DURATION.card * 1000,
    shortest: 150,
    complex: 350,
  },
  easing: {
    easeInOut: cssEase(EASE.inOut),
    easeOut: cssEase(EASE.out),
    sharp: cssEase(EASE.inOut),
    easeIn: cssEase(EASE.in),
  },
};

/** Micro-interactions for every MUI control in the app, merged into both themes. */
export const motionComponents = {
  MuiOutlinedInput: {
    styleOverrides: {
      root: {
        '& .MuiOutlinedInput-notchedOutline': {
          transition: microTransition('border-color', 'box-shadow'),
        },
        '&.Mui-focused .MuiOutlinedInput-notchedOutline': { boxShadow: focusRing },
      },
    },
  },
  MuiPaginationItem: {
    styleOverrides: {
      root: {
        ...motionPreferredPress(0.94),
        transition: microTransition('background-color', 'border-color', 'color', 'transform'),
      },
    },
  },
  MuiIconButton: {
    styleOverrides: {
      root: {
        ...motionPreferredPress(0.92),
        transition: microTransition('background-color', 'color', 'transform'),
      },
    },
  },
  MuiCheckbox: {
    styleOverrides: {
      root: {
        ...motionPreferredPress(0.92),
        transition: microTransition('color', 'transform'),
      },
    },
  },
  MuiTooltip: {
    defaultProps: {
      slotProps: { transition: { timeout: DURATION.micro * 1000 } },
      enterDelay: 200,
    },
  },
  MuiPopover: {
    defaultProps: {
      transitionDuration: { enter: DURATION.card * 1000, exit: DURATION.micro * 1000 },
    },
  },
  MuiTabs: {
    styleOverrides: {
      root: { '& .MuiTab-root': { transition: microTransition('color', 'opacity') } },
    },
  },
  MuiListItemButton: {
    styleOverrides: { root: { transition: microTransition('background-color') } },
  },
  MuiMenuItem: {
    styleOverrides: { root: { transition: microTransition('background-color') } },
  },
  MuiSkeleton: {
    defaultProps: { animation: 'wave' as const },
  },
};
