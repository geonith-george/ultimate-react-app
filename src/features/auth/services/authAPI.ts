import { apiClient } from '@/shared/services/api/client';
import { API_ENDPOINTS } from '@/app/config/constants';

export const authAPI = {
  login: async (credentials) => {
    return await apiClient.post(API_ENDPOINTS.AUTH.LOGIN, credentials);
  },

  register: async (userData) => {
    return await apiClient.post(API_ENDPOINTS.AUTH.REGISTER, userData);
  },

  logout: async () => {
    return await apiClient.post(API_ENDPOINTS.AUTH.LOGOUT);
  },

  refreshToken: async (refreshToken) => {
    return await apiClient.post(API_ENDPOINTS.AUTH.REFRESH, { refreshToken });
  },
};
