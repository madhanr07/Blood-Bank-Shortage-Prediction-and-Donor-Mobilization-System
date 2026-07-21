import React, { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '../services/authService';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check for existing authentication on mount
  useEffect(() => {
    const checkAuth = () => {
      const token = authService.getToken();
      const storedUser = authService.getUser();
      const storedRole = authService.getRole();

      if (token && storedUser) {
        setUser(storedUser);
        setRole(storedRole);
      }
      setLoading(false);
    };

    checkAuth();
  }, []);

  const login = async (email, password, userType = 'admin') => {
    try {
      let response;
      if (userType === 'donor') {
        response = await authService.donorLogin(email, password);
      } else {
        response = await authService.login(email, password);
      }

      const { data } = response;
      const { token, role, userType: responseUserType } = data;
      
      // Use userType for donors, role for admin/staff
      const userRole = userType === 'donor' ? responseUserType : (role?.name || role || 'ADMIN');

      authService.storeAuthData(token, data, userRole);
      setUser(data);
      setRole(userRole);

      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const logout = () => {
    authService.logout();
    setUser(null);
    setRole(null);
  };

  const value = {
    user,
    role,
    loading,
    isAuthenticated: !!user,
    login,
    logout,
    hasRole: (requiredRole) => role === requiredRole,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
