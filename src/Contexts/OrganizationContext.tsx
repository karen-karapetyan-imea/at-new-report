import { createContext, useContext, ReactNode, useState, useMemo } from 'react';
type CreateNodeContextType = {
  [propKey: string]: any;
};
const OrganizationContext = createContext({} as CreateNodeContextType);

interface UserInfo {
  isVerified: boolean;
  createdAt: string;
  firstName: string;
  isActive: boolean;
  lastName: string;
  credits: number;
  email: string;
  id: number;
}
export interface WorkspaceDataTYpe {
  identityType: string;
  isPrimary: boolean;
  logoS3Url: string;
  credits: number;
  kind: string;
  name: string;
  role: string;
  id: number;
}

type Props = {
  children: any;
};

export const OrganizationContextProvider = ({ children }: Props): ReactNode => {
  const [userInfo, setUserInfo] = useState<null | UserInfo>(null);
  const [workspacesData, setWorkspacesData] = useState<null | WorkspaceDataTYpe[]>(null);
  const [currentWorkspaceUserRole, setCurrentWorkspaceUserRole] = useState<null | WorkspaceDataTYpe[]>(null);

  const contextData = useMemo(
    () => ({
      setCurrentWorkspaceUserRole,
      currentWorkspaceUserRole,
      setWorkspacesData,
      workspacesData,
      setUserInfo,
      userInfo,
    }),
    [userInfo],
  );

  return <OrganizationContext.Provider value={contextData}>{children}</OrganizationContext.Provider>;
};

// eslint-disable-next-line react-refresh/only-export-components
export const useOrganizationContext = () => {
  const contextData = useContext(OrganizationContext);
  return contextData;
};
