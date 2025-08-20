import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api',
});

// Add token to requests
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  
  // Debug cart-related requests
  if (config.url.includes('cart')) {
    console.log('🔍 API REQUEST:', config.method.toUpperCase(), config.url);
    console.log('🔍 API TOKEN:', token ? 'Present' : 'Missing');
  }
  
  return config;
});

// Debug cart-related responses
API.interceptors.response.use(
  (response) => {
    if (response.config.url.includes('cart')) {
      console.log('🔍 API RESPONSE:', response.config.method.toUpperCase(), response.config.url);
      console.log('🔍 API DATA:', response.data);
    }
    return response;
  },
  (error) => {
    if (error.config?.url.includes('cart')) {
      console.log('🔍 API ERROR:', error.config.method.toUpperCase(), error.config.url);
      console.log('🔍 API ERROR DATA:', error.response?.data);
    }
    return Promise.reject(error);
  }
);

export default API;