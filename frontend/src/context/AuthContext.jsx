import React, { createContext, useState, useEffect, useContext } from 'react';
import api from '../utils/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem('ub_token'));
  const [loading, setLoading] = useState(true);

  // Load current user profile on startup if token exists
  useEffect(() => {
    const fetchUser = async () => {
      const storedToken = localStorage.getItem('ub_token');
      if (storedToken) {
        try {
          const res = await api.get('/auth/me');
          setUser(res.data);
          localStorage.setItem('ub_user', JSON.stringify(res.data));
        } catch (err) {
          console.error('Failed to restore session:', err);
          logout();
        }
      }
      setLoading(false);
    };

    fetchUser();
  }, []);

  const login = async (identifier, password) => {
    const res = await api.post('/auth/login', { identifier, password });
    const { token: receivedToken, user: receivedUser } = res.data;
    
    localStorage.setItem('ub_token', receivedToken);
    localStorage.setItem('ub_user', JSON.stringify(receivedUser));
    setToken(receivedToken);
    setUser(receivedUser);
    return receivedUser;
  };

  const register = async (formData) => {
    // Check if formData is instance of FormData (multipart for pic) or plain object
    const isFormData = formData instanceof FormData;
    const res = await api.post('/auth/register', formData, {
      headers: isFormData ? { 'Content-Type': 'multipart/form-data' } : {},
    });
    const { token: receivedToken, user: receivedUser } = res.data;

    localStorage.setItem('ub_token', receivedToken);
    localStorage.setItem('ub_user', JSON.stringify(receivedUser));
    setToken(receivedToken);
    setUser(receivedUser);
    return receivedUser;
  };

  const updateProfile = async (formData) => {
    const isFormData = formData instanceof FormData;
    const res = await api.put('/auth/profile', formData, {
      headers: isFormData ? { 'Content-Type': 'multipart/form-data' } : {},
    });
    setUser(res.data.user);
    localStorage.setItem('ub_user', JSON.stringify(res.data.user));
    return res.data.user;
  };

  const refreshUser = async () => {
    try {
      const res = await api.get('/auth/me');
      setUser(res.data);
      localStorage.setItem('ub_user', JSON.stringify(res.data));
      return res.data;
    } catch (err) {
      console.error('Error refreshing user:', err);
    }
  };

  const logout = () => {
    localStorage.removeItem('ub_token');
    localStorage.removeItem('ub_user');
    setToken(null);
    setUser(null);
  };

  const isAdmin = user?.role === 'ADMIN' || user?.role === 'SUPER_ADMIN';

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        isAdmin,
        login,
        register,
        logout,
        updateProfile,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
