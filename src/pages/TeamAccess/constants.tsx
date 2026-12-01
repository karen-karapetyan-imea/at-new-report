export type TeamMemberType = {
  liveTrackingEnabled: boolean;
  profilePhotoS3Url: string;
  creditsUsedPeriod: number;
  invitationId: string;
  creditAccess: string;
  creditLimit: number;
  firstName: string;
  joinedAt: string;
  lastName: string;
  memberId: number;
  status: string;
  userId: number;
  email: string;
  role: string;
};

export enum MemberStatusEnum {
  PENDING = 'pending',
  ACCEPTED = 'accepted',
  DECLINED = 'declined',
  EXPIRED = 'expired',
  REVOKED = 'revoked',
}

export const TableColumns = [
  {
    headerName: 'Member',
    field: 'member',
    width: '29%',
  },
  {
    headerName: 'Role',
    field: 'role',
    width: '10%',
  },
  {
    headerName: 'Credit Access',
    field: 'creditAccess',
    width: '10%',
  },
  {
    headerName: 'Credits Used',
    field: 'creditsUsedPeriod',
    width: '12%',
  },
  {
    field: 'liveTrackingEnabled',
    headerName: 'Live Tracking',
    width: '10%',
  },
  {
    headerName: 'Status',
    field: 'status',
    width: '12%',
  },
  {
    headerName: 'Date Joined',
    field: 'joinedAt',
    width: '12%',
  },
  {
    headerName: 'Actions',
    field: 'actions',
    width: '5%',
  },
];
