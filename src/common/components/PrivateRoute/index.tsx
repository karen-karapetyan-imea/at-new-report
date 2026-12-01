import { useLocation, useNavigate } from 'react-router-dom';
import { ReactNode, useEffect } from 'react';
import { Navigate } from 'react-router-dom';

interface PrivateRouteProps {
  children: ReactNode;
}

export const PrivateRoute = ({ children }: PrivateRouteProps) => {
  const location = useLocation();
  const navigate = useNavigate();

  const token = localStorage.getItem('token');
  const isOnboarded = localStorage.getItem('isOnboarded');
  const workspaceId = localStorage.getItem('workspaceId');

  useEffect(() => {
    if (workspaceId && workspaceId !== 'undefined') {
      return;
    }

    localStorage.clear();
    navigate('/login');
  }, []);

  return token && workspaceId ? (
    isOnboarded === 'true' ? (
      children
    ) : location.pathname !== '/onboarding' ? (
      <Navigate to="/onboarding" />
    ) : (
      children
    )
  ) : (
    <Navigate to="/login" />
  );
};
