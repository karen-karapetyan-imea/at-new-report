import { createTheme, PaletteMode } from '@mui/material';

import { motionComponents, themeTransitions } from './motionOverrides';
import { lightThemeObject } from './lightTheme';
import { darkThemeObject } from './darkTheme';

const themeObject = {
  light: lightThemeObject,
  dark: darkThemeObject,
};

function getThemeObjectByMode(mode: PaletteMode) {
  return createTheme(
    {
      palette: {
        mode,
        ...themeObject[mode].palette,
      },
      components: { ...themeObject[mode].components },
      transitions: themeTransitions,
      cssVariables: true,
      typography: {},
    },
    { components: motionComponents },
  );
}

export { getThemeObjectByMode };
