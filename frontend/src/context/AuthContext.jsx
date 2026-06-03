import React, { createContext, useContext, useEffect, useState } from 'react';
import { authSignup, authLogin } from '../services/api';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check localStorage for a mock session
    try {
      const savedUser = localStorage.getItem('klas_mock_user');
      if (savedUser && savedUser !== 'undefined') {
        const parsed = JSON.parse(savedUser);
        setUser(parsed);
        setUserData(parsed);
      }
    } catch (err) {
      console.error("Failed to parse mock user", err);
      localStorage.removeItem('klas_mock_user');
    } finally {
      setLoading(false);
    }
  }, []);

  const signup = async (email, password, role = 'student', name = '') => {
    const data = await authSignup(email, password, role, name);
    const apiUser = data.user;
    setUser(apiUser);
    setUserData(apiUser);
    localStorage.setItem('klas_mock_user', JSON.stringify(apiUser));
    return { user: apiUser };
  };

  const login = async (email, password) => {
    const data = await authLogin(email, password);
    const apiUser = data.user;
    setUser(apiUser);
    setUserData(apiUser);
    localStorage.setItem('klas_mock_user', JSON.stringify(apiUser));
    return { user: apiUser };
  };

  const loginWithGoogle = async () => {
    const mockUser = { uid: 'mock-google-123', email: 'google@user.com', role: 'student', name: 'Google User' };
    setUser(mockUser);
    setUserData(mockUser);
    localStorage.setItem('klas_mock_user', JSON.stringify(mockUser));
    return { user: mockUser };
  };

  const logout = () => {
    setUser(null);
    setUserData(null);
    localStorage.removeItem('klas_mock_user');
  };

  const value = {
    user,
    userData,
    signup,
    login,
    loginWithGoogle,
    logout,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
