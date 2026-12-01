import { ReactNode } from 'react';

import { useOrganizationContext } from '../Contexts/OrganizationContext';
import LazyComponent from '../common/components/SuspenseWrapper';
import { LazyLoadedNotFound } from '../routes/LazyLoadPages';
import { MANAGER, VIEWER } from '../constants';

export const PaymentRouteGuard = ({ children }: { children: ReactNode }) => {
  const { currentWorkspaceUserRole } = useOrganizationContext();

  if (currentWorkspaceUserRole === MANAGER || currentWorkspaceUserRole === VIEWER) {
    return <LazyComponent Component={LazyLoadedNotFound} />;
  }

  return <>{children}</>;
};
