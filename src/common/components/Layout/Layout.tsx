import { ReactNode, useEffect, useState, Suspense } from 'react';
import { useNavigate, Outlet } from 'react-router-dom';
import Box from '@mui/material/Box';

import { LayoutLoader } from '../../components/UI-Components/LayoutLoader';
import { AppDrawer } from '../../components/AppDrawer';

import { useOrganizationContext, WorkspaceDataTYpe } from '/src/Contexts/OrganizationContext';
import { getWorkspacesData, getUserData } from '/src/services/authService';
import { NewColors } from '/src/globalStyles/colors';
import { PageTransition } from '/src/common/motion';
import { checkIsAuthorized } from '/src/utils';

export const Layout = (): ReactNode => {
  const navigate = useNavigate();

  const token = localStorage.getItem('token');
  const refreshToken = localStorage.getItem('refreshToken');
  const isDrawerOpen = localStorage.getItem('isDrawerOpen');
  localStorage.setItem('isDrawerOpen', isDrawerOpen || '1');

  const [isLayoutLoading, setIsLayoutLoading] = useState(true);

  const { setCurrentWorkspaceUserRole, setWorkspacesData, setUserInfo } = useOrganizationContext();

  useEffect(() => {
    if (!token) {
      setIsLayoutLoading(false);
      return;
    }

    (async () => {
      try {
        const [
          { data: userData },
          {
            data: { items },
          },
        ] = await Promise.all([getUserData(), getWorkspacesData()]);
        setWorkspacesData(items);
        const workspaceId = localStorage.getItem('workspaceId');
        setCurrentWorkspaceUserRole(
          items.find((item: WorkspaceDataTYpe) => {
            return String(item.id) === workspaceId;
          }).role,
        );

        localStorage.setItem('userId', userData.id);
        setUserInfo(userData);
      } catch (error: any) {
        if (
          error?.response?.status === 403 &&
          error?.response?.data?.detail === 'Onboarding must be completed before accessing this feature'
        ) {
          localStorage.setItem('isOnboarded', 'false');
          navigate('/onboarding');
        }

        if (error?.response?.status === 401 && refreshToken) {
          const result = await checkIsAuthorized(refreshToken);

          if (!result?.isAuthorized) {
            localStorage.clear();
            navigate('/login');
            return;
          }

          window.location.reload();
        }
      } finally {
        setIsLayoutLoading(false);
      }
    })();
  }, []);

  return (
    <Box
      sx={{
        display: 'flex',
      }}
    >
      <AppDrawer isLayoutLoading={isLayoutLoading} />

      <Box
        sx={{
          backgroundColor: NewColors().mineBackground,
          boxSizing: 'border-box',
          overflow: 'auto',
          height: '100vh',
          flexGrow: 1,
          pt: '48px',
        }}
        component="main"
      >
        {isLayoutLoading ? (
          <LayoutLoader />
        ) : (
          <PageTransition>
            <Suspense fallback={<LayoutLoader />}>
              <Outlet />
            </Suspense>
          </PageTransition>
        )}
      </Box>
    </Box>
  );
};
