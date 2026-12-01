export type InvitationDataType = {
  workspaceLogoS3Url: string;
  inviterFullName: string;
  workspaceName: string;
  userId: null | string;
  isRegistered: boolean;
  invitedEmail: string;
  assignedRole: string;
  expiresAt: Date;
  status: string;
  message: null;
};
