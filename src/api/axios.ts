import axios from 'axios';

import { checkIsAuthorized } from '../utils';

import { BASE_URL } from '/src/constants/envVarables';

const createAxiosInstance = (priceKey?: string) => {
  const axiosInstance = axios.create({
    baseURL: BASE_URL,
  });
  if (priceKey) {
    axiosInstance.defaults.headers['priceKey'] = priceKey;
  }
  const token = localStorage.getItem('token');
  if (token) {
    axiosInstance.defaults.headers['Authorization'] = `Bearer ${token}`;
  }

  const workspaceId = localStorage.getItem('workspaceId');
  if (workspaceId) {
    axiosInstance.defaults.headers['X-Workspace-Id'] = workspaceId;
  }

  axiosInstance.interceptors.response.use(
    (config) => config,

    async (config) => {
      const originalRequest = config.config;

      if (config.response && config.response.status === 401) {
        const refreshToken = localStorage.getItem('refreshToken');

        if (!refreshToken) {
          localStorage.clear();
          window.location.href = '/login';
          return Promise.reject(config);
        }

        try {
          const data = await checkIsAuthorized(refreshToken);
          if (data && data.isAuthorized && data.token) {
            originalRequest.headers['Authorization'] = `Bearer ${data.token}`;
            localStorage.setItem('token', data.token);
            localStorage.setItem('refreshToken', data.refreshToken);
            return axiosInstance(originalRequest);
          } else {
            return Promise.reject(config);
          }
        } catch {
          return Promise.reject(config);
        }
      }
      return Promise.reject(config);
    },
  );

  return axiosInstance;
};

export default createAxiosInstance;
