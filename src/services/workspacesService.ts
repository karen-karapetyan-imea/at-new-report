import axios from 'axios';

import { BASE_URL } from '../constants/envVarables';
import createAxiosInstance from '../api/axios';

type registrationPostType = {
  repeatPassword: string;
  firstName: string;
  lastName: string;
  password: string;
};

export const getAllMembers = () => {
  try {
    const response = createAxiosInstance().get('/api/v1/workspaces/current/members');
    return response;
  } catch (error) {
    throw error;
  }
};

export const deleteMembers = (id: number | string) => {
  try {
    const response = createAxiosInstance().delete(
      `/api/v1/workspaces/current/members?member_or_invitation_id=${id}`,
    );
    return response;
  } catch (error) {
    throw error;
  }
};

export const resendInvitation = (invitationId: string) => {
  try {
    const response = createAxiosInstance().post(
      `/api/v1/workspaces/current/invitations/${invitationId}/resend`,
    );
    return response;
  } catch (error) {
    throw error;
  }
};

export const sendInvitation = (data: {
  liveTrackingEnabled: boolean;
  creditAccess: string;
  creditLimit: number;
  emails: string[];
  role: string;
}) => {
  try {
    const response = createAxiosInstance().post('/api/v1/workspaces/current/invitations', data);
    return response;
  } catch (error) {
    throw error;
  }
};

export const editPermissions = ({
  memberId,
  payload,
}: {
  payload: { liveTrackingEnabled: boolean; creditAccess: string; creditLimit: number; role: string };
  memberId: number;
}) => {
  try {
    const response = createAxiosInstance().patch(`/api/v1/workspaces/current/members/${memberId}`, payload);
    return response;
  } catch (error) {
    throw error;
  }
};

export const invitationDataGet = async (invitationId: string) => {
  try {
    const response = await axios.get(`${BASE_URL}api/v1/invitations/${invitationId}`);
    return response;
  } catch (error) {
    throw error;
  }
};

export const acceptInvitation = async (invitationId: string) => {
  try {
    const response = await axios.post(`${BASE_URL}api/v1/invitations/${invitationId}/accept`);
    return response;
  } catch (error) {
    throw error;
  }
};

export const declineInvitation = async (invitationId: string) => {
  try {
    const response = await axios.post(`${BASE_URL}api/v1/invitations/${invitationId}/decline`);
    return response;
  } catch (error) {
    throw error;
  }
};

export const invitedRegistrationPost = async ({
  invitationId,
  payload,
}: {
  payload: registrationPostType;
  invitationId: string;
}) => {
  try {
    const response = await createAxiosInstance().post(`api/v1/invitations/${invitationId}/register`, payload);
    return response;
  } catch (error) {
    throw error;
  }
};
