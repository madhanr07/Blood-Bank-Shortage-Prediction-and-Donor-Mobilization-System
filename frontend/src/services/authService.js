import api from './api';

export const authService = {
  // Login for Admin and Staff
  login: async (email, password) => {
    const response = await api.post('/auth/login', { email, password });
    return response.data;
  },

  // Login for Donor
  donorLogin: async (email, password) => {
    const response = await api.post('/auth/donor/login', { email, password });
    return response.data;
  },

  // Logout
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('role');
  },

  // Store authentication data
  storeAuthData: (token, user, role) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
    localStorage.setItem('role', role);
  },

  // Get stored token
  getToken: () => {
    return localStorage.getItem('token');
  },

  // Get stored user
  getUser: () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },

  // Get stored role
  getRole: () => {
    return localStorage.getItem('role');
  },

  // Check if user is authenticated
  isAuthenticated: () => {
    const token = localStorage.getItem('token');
    return !!token;
  },

  // Check if user has specific role
  hasRole: (role) => {
    const userRole = localStorage.getItem('role');
    return userRole === role;
  },
};
