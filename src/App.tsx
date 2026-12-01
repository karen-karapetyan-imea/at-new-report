import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, CssBaseline, PaletteMode } from '@mui/material';
import { ErrorBoundary } from 'react-error-boundary';
import { ToastContainer } from 'react-toastify';
import { MotionConfig } from 'motion/react';
import { useMemo } from 'react';

import { ErrorBoundaryModal } from './common/components/UI-Components/ErrorBoundaryModal';
import { LazyLoadedInvitationPage, LazyLoadedNotFound } from './routes/LazyLoadPages';
import { ThemeContextProvider, useThemeContext } from './Contexts/ThemeContext';
import LazyComponent from './common/components/SuspenseWrapper';
import { ArtyContextProvider } from './Contexts/ArtyContext';
import { getThemeObjectByMode } from './globalStyles/theme';
import { PrivateRoutes, AuthRoutes } from './routes';
import { toastConfigs } from './constants';

const ThemedApp = () => {
  const { colorMode } = useThemeContext();
  const theme = useMemo(() => getThemeObjectByMode(colorMode as PaletteMode), [colorMode]);

  return (
    <ThemeProvider theme={theme}>
      <MotionConfig reducedMotion="user">
        <ToastContainer {...toastConfigs(colorMode)} />
        <ErrorBoundary fallback={<ErrorBoundaryModal />}>
          <CssBaseline />
          <Router>
            <Routes>
              {PrivateRoutes}
              {AuthRoutes}

              <Route
                element={
                  <ArtyContextProvider>
                    <LazyLoadedInvitationPage />
                  </ArtyContextProvider>
                }
                path="/invitations/:invitationId"
              />
              <Route element={<LazyComponent Component={LazyLoadedNotFound} />} path="*" />
            </Routes>
          </Router>
        </ErrorBoundary>
      </MotionConfig>
    </ThemeProvider>
  );
};

function App() {
  return (
    <ThemeContextProvider>
      <ThemedApp />
    </ThemeContextProvider>
  );
}

export default App;
