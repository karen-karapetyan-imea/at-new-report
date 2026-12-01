import { lazy } from 'react';

export const LazyLoadedIntegrationGooglePage = lazy(() => import('../pages/Login/IntegrationGooglePage'));
export const LazyLoadedRegistration = lazy(() => import('../pages/Registration'));
export const LazyForgotPassword = lazy(() => import('../pages/ForgotPassword'));
export const LazyResetPassword = lazy(() => import('../pages/ResetPassword'));
export const LazyLoadedNotFound = lazy(() => import('../pages/NotFound'));
export const LazyLoadedLogin = lazy(() => import('../pages/Login'));
export const LazyLoadedConfirmEmail = lazy(() => import('../pages/ConfirmEmail'));

export const LazyLoadedArtworks = lazy(() => import('../pages/Artworks'));
export const LazyLoadedSingleArtworkPage = lazy(() => import('../pages/SingleArtworkPage'));

export const LazyLoadedPayment = lazy(() => import('../pages/Payment'));
export const LazyLoadedPaymentSuccess = lazy(() => import('../pages/Payment/PaymentSuccess'));
export const LazyLoadedPaymentFail = lazy(() => import('../pages/Payment/PaymentFail'));

export const LazyLoadedCollections = lazy(() => import('../pages/Collections'));
export const LazyLoadedSingleCollectionPage = lazy(() => import('../pages/SingleCollectionPage'));

export const LazyLoadedTrading = lazy(() => import('../pages/Trading'));
export const LazyLoadedSingleTracking = lazy(() => import('../pages/SingleTracking'));

export const LazyLoadedValuations = lazy(() => import('../pages/Valuations'));
export const LazyLoadedOnboarding = lazy(() => import('../pages/Onboarding'));

export const LazyLoadedAuthentications = lazy(() => import('../pages/Authentications'));
export const LazyLoadedSingleAuthentication = lazy(() => import('../pages/SingleAuthentication'));
export const LazyLoadedAuthenticationsPaymentSuccess = lazy(
  () => import('../pages/SingleAuthentication/PaymentSuccess'),
);
export const LazyLoadedAuthenticationsPaymentFail = lazy(
  () => import('../pages/SingleAuthentication/PaymentFail'),
);

export const LazyLoadedInvitationPage = lazy(() => import('../pages/InvitationPage'));

export const LazyLoadedVerificationsPage = lazy(() => import('../pages/VerificationsPage'));
export const LazyLoadedSingleVerification = lazy(() => import('../pages/SingleVerification'));
export const LazyLoadedSingleTransaction = lazy(() => import('../pages/SingleTransaction'));
export const LazyLoadedVerificationPaymentSuccess = lazy(
  () => import('../pages/SingleTransaction/PaymentSuccess'),
);
export const LazyLoadedVerificationPaymentFail = lazy(() => import('../pages/SingleTransaction/PaymentFail'));

export const LazyLoadedDashboard = lazy(() => import('../pages/Dashboard'));
export const LazyLoadedProfile = lazy(() => import('../pages/Profile'));
export const LazyLoadedTeamAccess = lazy(() => import('../pages/TeamAccess'));
