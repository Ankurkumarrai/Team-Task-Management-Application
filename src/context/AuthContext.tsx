import React, { createContext, useContext, useState } from 'react';
import { AuthState } from '../types';
import { storage } from '../services/storage';

interface AuthContextType extends AuthState {
  login: (email: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [auth, setAuth] = useState<AuthState>(() => {
    const saved = localStorage.getItem('taskly_auth_session');
    return saved ? JSON.parse(saved) : { user: null, token: null, isAuthenticated: false };
  });

  const login = async (email: string) => {
    const users = storage.getUsers();
    const user = users.find(u => u.email === email);
    
    if (user) {
      const newState = {
        user,
        token: 'mock-jwt-token-' + user.id,
        isAuthenticated: true,
      };
      setAuth(newState);
      localStorage.setItem('taskly_auth_session', JSON.stringify(newState));
    } else {
      throw new Error('User not found');
    }
  };

  const logout = () => {
    setAuth({ user: null, token: null, isAuthenticated: false });
    localStorage.removeItem('taskly_auth_session');
  };

  return (
    <AuthContext.Provider value={{ ...auth, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
