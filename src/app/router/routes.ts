export const ROUTES = {
  HOME: '/',
  DASHBOARD: '/dashboard',
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    FORGOT_PASSWORD: '/auth/forgot-password',
  },
  USERS: {
    LIST: '/users',
    DETAIL: '/users/:id',
  },
  PROFILE: '/profile',
} as const;
