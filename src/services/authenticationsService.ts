import createAxiosInstance from '../api/axios';

export const getAuthenticationsData = () => {
  try {
    const response = createAxiosInstance().get('/api/v1/authentications');
    return response;
  } catch (error) {
    throw error;
  }
};

export const getAuthentication = (authenticationId: string) => {
  try {
    const response = createAxiosInstance().get(`/api/v1/authentications/${authenticationId}`);
    return response;
  } catch (error) {
    throw error;
  }
};

export const downloadAuthenticationCertificate = (authenticationId: string) => {
  try {
    const response = createAxiosInstance().get(`/api/v1/authentications/${authenticationId}/certificate`, {
      responseType: 'blob',
    });
    return response;
  } catch (error) {
    throw error;
  }
};

export const startAuthentication = async (data: FormData) => {
  try {
    const axiosConfig = {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    };

    const response = await createAxiosInstance().post('/api/v1/authentications', data, axiosConfig);
    return response;
  } catch (error) {
    throw error;
  }
};
