import createAxiosInstance from '../api/axios';

export const getGoogleSignInUrl = () => {
  try {
    const response = createAxiosInstance().get('/api/v1/auth/google/url');
    return response;
  } catch (error) {
    throw error;
  }
};

export const getGoogleTokenPost = (data: { state: string; code: string }) => {
  try {
    const response = createAxiosInstance().post('/api/v1/auth/google/login', data);
    return response;
  } catch (error) {
    throw error;
  }
};

export const postGmailToken = (token: string) => {
  try {
    const response = createAxiosInstance().post('/channel/google/google-token', { token });
    return response;
  } catch (error) {
    throw error;
  }
};

export const getDashboard = () => {
  try {
    const response = createAxiosInstance().get('/api/v1/dashboard');
    return response;
  } catch (error) {
    throw error;
  }
};
