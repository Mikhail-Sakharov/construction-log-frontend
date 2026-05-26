import axios from 'axios';

export const createAPI = () => {
  const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000',
  });

  return api;
};
