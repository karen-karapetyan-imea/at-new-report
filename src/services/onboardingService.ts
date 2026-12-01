import createAxiosInstance from '../api/axios';

export const getIdentityTypes = () => {
  try {
    const response = createAxiosInstance().get('/api/v1/onboarding/identity-types');
    return response;
  } catch (error) {
    throw error;
  }
};

export const getCountries = () => {
  try {
    const response = createAxiosInstance().get('/api/v1/onboarding/countries');
    return response;
  } catch (error) {
    throw error;
  }
};

export const getIntentChoices = () => {
  try {
    const response = createAxiosInstance().get('/api/v1/onboarding/intent-choices');
    return response;
  } catch (error) {
    throw error;
  }
};

export const completeOnboardingPost = async (data: FormData) => {
  try {
    const axiosConfig = {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    };

    const response = await createAxiosInstance().post('/api/v1/onboarding/complete', data, axiosConfig);
    return response;
  } catch (error) {
    throw error;
  }
};
