import { Navigate, Route } from 'react-router-dom';

import {
  LazyLoadedIntegrationGooglePage,
  LazyLoadedRegistration,
  LazyLoadedConfirmEmail,
  LazyForgotPassword,
  LazyResetPassword,
  LazyLoadedLogin,
} from './LazyLoadPages';
import LazyComponent from '../common/components/SuspenseWrapper';
import { ArtyContextProvider } from '../Contexts/ArtyContext';
import { AuthRoute } from '../common/components/AuthRoute';

export const AuthRoutes = (
  <Route
    element={
      <ArtyContextProvider>
        <AuthRoute />
      </ArtyContextProvider>
    }
    path="/"
  >
    <Route element={<Navigate to="/login" replace />} index />
    <Route element={<LazyComponent Component={LazyLoadedLogin} />} path="/login" />
    <Route element={<LazyComponent Component={LazyLoadedRegistration} />} path="/registration" />
    <Route element={<LazyComponent Component={LazyLoadedIntegrationGooglePage} />} path="/auth/google" />
    <Route element={<LazyComponent Component={LazyResetPassword} />} path="/reset-password" />
    <Route element={<LazyComponent Component={LazyForgotPassword} />} path="/forgot-password" />
    <Route element={<LazyComponent Component={LazyLoadedConfirmEmail} />} path="/verify-email" />
  </Route>
);
