import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api/v1';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor - Add JWT token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor - Handle errors
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response) {
      const { status, data } = error.response;
      
      // Handle 401 Unauthorized
      if (status === 401) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/admin/login';
        return Promise.reject(new Error('Session expired. Please login again.'));
      }
      
      // Handle 403 Forbidden
      if (status === 403) {
        return Promise.reject(new Error('Access denied. You do not have permission.'));
      }
      
      // Handle 404 Not Found
      if (status === 404) {
        return Promise.reject(new Error('Resource not found.'));
      }
      
      // Handle 500 Server Error
      if (status === 500) {
        return Promise.reject(new Error('Server error. Please try again later.'));
      }
      
      // Handle validation errors
      if (data && data.message) {
        return Promise.reject(new Error(data.message));
      }
      
      return Promise.reject(new Error('An error occurred. Please try again.'));
    } else if (error.request) {
      // Network error
      return Promise.reject(new Error('Network error. Please check your connection.'));
    } else {
      // Other errors
      return Promise.reject(new Error('An unexpected error occurred.'));
    }
  }
);

export default api;
