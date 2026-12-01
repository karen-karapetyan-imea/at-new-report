import axios from 'axios';

import { BASE_URL } from '../constants/envVarables';
import createAxiosInstance from '../api/axios';

type loginPostType = {
  password: string;
  email: string;
};

type registrationPostType = {
  confirmPassword: string;
  firstName: string;
  lastName: string;
  password: string;
  email: string;
};

export const loginPost = async (data: loginPostType) => {
  try {
    const response = await createAxiosInstance().post('/api/v1/auth/login', data);
    return response;
  } catch (error) {
    throw error;
  }
};

export const refreshTokenPost = async (refreshToken: string) => {
  try {
    const { data } = await axios.post(`${BASE_URL}api/v1/auth/refresh`, {
      refreshToken,
    });
    return data;
  } catch (error) {
    throw error;
  }
};

export const logOut = async (data: { refreshToken: string }) => {
  try {
    await createAxiosInstance().post('/api/v1/auth/logout?global_logout=false', data);
  } catch (error) {
    throw error;
  }
};

export const registrationPost = async (data: registrationPostType) => {
  try {
    const response = await createAxiosInstance().post('/api/v1/auth/register', data);
    return response;
  } catch (error) {
    throw error;
  }
};

export const confirmUserEmail = async ({ token }: { token: string }) => {
  try {
    const response = await createAxiosInstance().post(`/api/v1/auth/verify-email`, { token });
    return response;
  } catch (error) {
    throw error.response.data;
  }
};

export const resendConfirmEmail = async (email: string) => {
  try {
    await createAxiosInstance().post('/api/v1/auth/resend-verification', {
      email,
    });
  } catch (error) {
    throw error.response.data;
  }
};

export const forgotPasswordPost = async (email: string) => {
  try {
    await createAxiosInstance().post('/api/v1/auth/forgot-password', {
      email,
    });
  } catch (error) {
    throw error.response.data;
  }
};

export const resendForgotPasswordPost = async (email: string) => {
  try {
    await createAxiosInstance().post('/api/v1/auth/resend-password-reset', {
      email,
    });
  } catch (error) {
    throw error.response.data;
  }
};

export const resetPasswordPost = async (data: { newPassword: string; token: string }) => {
  try {
    await createAxiosInstance().post('/api/v1/auth/reset-password', data);
  } catch (error) {
    throw error.response.data;
  }
};

export const getUserData = () => {
  try {
    const response = createAxiosInstance().get('/api/v1/me');
    return response;
  } catch (error) {
    throw error;
  }
};

export const getUserInitialData = () => {
  try {
    const response = createAxiosInstance().get('/api/v1/onboarding/user-info');
    return response;
  } catch (error) {
    throw error;
  }
};

export const getProfileData = () => {
  try {
    const response = createAxiosInstance().get('/api/v1/me/profile');
    return response;
  } catch (error) {
    throw error;
  }
};

export const saveProfileData = (data: {
  phoneNumber: string;
  companyName: string;
  firstName: string;
  lastName: string;
  country: string;
  website: string;
}) => {
  try {
    const response = createAxiosInstance().patch('/api/v1/me/profile', data);
    return response;
  } catch (error) {
    throw error;
  }
};

export const saveProfilePhoto = async (data: FormData) => {
  try {
    const axiosConfig = {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    };

    const response = await createAxiosInstance().post('/api/v1/me/profile/photo', data, axiosConfig);
    return response;
  } catch (error) {
    throw error;
  }
};

export const getWorkspacesData = () => {
  try {
    const response = createAxiosInstance().get('/api/v1/workspaces');
    return response;
  } catch (error) {
    throw error;
  }
};
