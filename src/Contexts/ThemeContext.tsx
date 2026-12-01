import { createContext, useContext, ReactNode, useEffect, useState, useMemo } from 'react';
import { flushSync } from 'react-dom';

import { prefersReducedMotion } from '../common/motion/tokens';

type CreateNodeContextType = {
  [propKey: string]: any;
};
const ThemeContext = createContext({} as CreateNodeContextType);

type Props = {
  children: any;
};

export const STORAGE_KEY = 'app-theme';

export type PaletteMode = 'dark' | 'light';

export const ThemeContextProvider = ({ children }: Props): ReactNode => {
  const [colorMode, setColorMode] = useState(localStorage.getItem(STORAGE_KEY) || 'dark');

  const toggleColorMode = () => {
    setColorMode((prevMode) => {
      localStorage.setItem(STORAGE_KEY, prevMode === 'light' ? 'dark' : 'light');
      return prevMode === 'light' ? 'dark' : 'light';
    });
  };

  /** Cross-fades the whole page, so colors never flip mid-paint. Falls back to an instant switch. */
  const toggleColorModeSmoothly = () => {
    if (!document.startViewTransition || prefersReducedMotion()) {
      toggleColorMode();
      return;
    }
    document.startViewTransition(() => flushSync(toggleColorMode));
  };

  useEffect(() => {
    const savedTheme = localStorage.getItem(STORAGE_KEY) as null | PaletteMode;

    if (savedTheme === 'light' || savedTheme === 'dark') {
      setColorMode(savedTheme);
      return;
    }

    if (!savedTheme) {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      localStorage.setItem(STORAGE_KEY, prefersDark ? 'dark' : 'dark');
      setColorMode(prefersDark ? 'dark' : 'dark');
    }
  }, []);

  const contextData = useMemo(
    () => ({
      toggleColorModeSmoothly,
      toggleColorMode,
      setColorMode,
      colorMode,
    }),
    [colorMode],
  );

  return <ThemeContext.Provider value={contextData}>{children}</ThemeContext.Provider>;
};

// eslint-disable-next-line react-refresh/only-export-components
export const useThemeContext = () => {
  const contextData = useContext(ThemeContext);
  return contextData;
};
