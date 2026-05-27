import { useState, useCallback } from 'react';
import { authAPI } from '../utils/api';

export const useAuth = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const login = useCallback(async (email, password) => {
    setLoading(true);
    setError(null);
    try {
      const response = await authAPI.login(email, password);
      localStorage.setItem('authToken', response.data.token);
      localStorage.setItem('name', response.data.name);
      return response.data;
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Login failed. Please try again.';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    authAPI.logout();
  }, []);

  const isAuthenticated = () => {
    return !!localStorage.getItem('authToken');
  };

  return {
    login,
    logout,
    isAuthenticated,
    loading,
    error,
  };
};
