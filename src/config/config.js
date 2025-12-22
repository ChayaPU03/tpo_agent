const ENV = import.meta.env.VITE_ENV || 'dev';

export const API_BASE_URL =
  ENV === 'prod'
    ? import.meta.env.VITE_API_BASE_URL_PROD
    : import.meta.env.VITE_API_BASE_URL_DEV;

