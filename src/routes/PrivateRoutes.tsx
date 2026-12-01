import { Route } from 'react-router-dom';

import {
  LazyLoadedAuthenticationsPaymentSuccess,
  LazyLoadedVerificationPaymentSuccess,
  LazyLoadedAuthenticationsPaymentFail,
  LazyLoadedVerificationPaymentFail,
  LazyLoadedSingleCollectionPage,
  LazyLoadedSingleAuthentication,
  LazyLoadedSingleVerification,
  LazyLoadedSingleArtworkPage,
  LazyLoadedSingleTransaction,
  LazyLoadedVerificationsPage,
  LazyLoadedAuthentications,
  LazyLoadedPaymentSuccess,
  LazyLoadedSingleTracking,
  LazyLoadedPaymentFail,
  LazyLoadedCollections,
  LazyLoadedValuations,
  LazyLoadedOnboarding,
  LazyLoadedTeamAccess,
  LazyLoadedDashboard,
  LazyLoadedArtworks,
  LazyLoadedPayment,
  LazyLoadedTrading,
  LazyLoadedProfile,
} from './LazyLoadPages';
import { SingleVerificationContextProvider } from '../Contexts/SingleVerificationContext';
import { SingleArtworkContextProvider } from '../Contexts/SingleArtworkContext';
import { OrganizationContextProvider } from '../Contexts/OrganizationContext';
import { PrivateRoute } from '../common/components/PrivateRoute';
import LazyComponent from '../common/components/SuspenseWrapper';
import { PaymentRouteGuard } from '../utils/PaymentRouteGuard';
import { ArtyContextProvider } from '../Contexts/ArtyContext';
import { Layout } from '../common/components/Layout/Layout';

export const PrivateRoutes = (
  <>
    <Route
      element={
        <PrivateRoute>
          <LazyComponent Component={LazyLoadedOnboarding} />
        </PrivateRoute>
      }
      path="/onboarding"
    />
    <Route
      element={
        <OrganizationContextProvider>
          <ArtyContextProvider>
            <PrivateRoute>
              <Layout />
            </PrivateRoute>
          </ArtyContextProvider>
        </OrganizationContextProvider>
      }
      path="/"
    >
      <Route element={<LazyLoadedDashboard />} path="/dashboard" />
      <Route element={<LazyLoadedProfile />} path="/profile" />
      <Route element={<LazyLoadedTeamAccess />} path="/team-access" />

      <Route path="/trading">
        <Route element={<LazyLoadedTrading />} index />
        <Route element={<LazyLoadedSingleTracking />} path="/trading/tracking/:id" />
      </Route>

      <Route path="/artworks">
        <Route element={<LazyLoadedArtworks />} index />
        <Route
          element={
            <SingleArtworkContextProvider>
              <LazyLoadedSingleArtworkPage />
            </SingleArtworkContextProvider>
          }
          path="/artworks/artwork/:id"
        />
      </Route>

      <Route path="/collections">
        <Route element={<LazyLoadedCollections />} index />
        <Route element={<LazyLoadedSingleCollectionPage />} path="/collections/collection/:id" />
      </Route>

      <Route element={<LazyLoadedValuations />} path="/valuations" />

      <Route path="/authentications">
        <Route element={<LazyLoadedAuthentications />} index />
        <Route element={<LazyLoadedSingleAuthentication />} path="/authentications/authentication/:id" />
        <Route
          element={<LazyLoadedAuthenticationsPaymentSuccess />}
          path="/authentications/authentication/:id/success"
        />
        <Route
          element={<LazyLoadedAuthenticationsPaymentFail />}
          path="/authentications/authentication/:id/fail"
        />
      </Route>

      <Route path="/verifications">
        <Route element={<LazyLoadedVerificationsPage />} index />
        <Route element={<LazyLoadedSingleTransaction />} path="/verifications/transaction/:id" />
        <Route
          element={
            <SingleVerificationContextProvider>
              <LazyLoadedSingleVerification />
            </SingleVerificationContextProvider>
          }
          path="/verifications/verification/:id"
        />
        <Route element={<LazyLoadedVerificationPaymentSuccess />} path="/verifications/:id/success" />
        <Route element={<LazyLoadedVerificationPaymentFail />} path="/verifications/:id/fail" />
      </Route>

      <Route path="/payment">
        <Route
          element={
            <PaymentRouteGuard>
              <LazyComponent Component={LazyLoadedPayment} />
            </PaymentRouteGuard>
          }
          index
        />
        <Route
          element={
            <PaymentRouteGuard>
              <LazyComponent Component={LazyLoadedPaymentSuccess} />
            </PaymentRouteGuard>
          }
          path="/payment/success"
        />
        <Route
          element={
            <PaymentRouteGuard>
              <LazyComponent Component={LazyLoadedPaymentFail} />
            </PaymentRouteGuard>
          }
          path="/payment/fail"
        />
      </Route>
    </Route>
  </>
);
