import { useState, useEffect } from 'react';
import { AuthState } from '../types';

const STORAGE_KEY = 'webapp_auth_state';
const VALID_CREDENTIALS = {
  email: 'alunodapaty487@receitas.com',
  password: 'acessoreceitas123'
};

export const useAuth = () => {
  const [authState, setAuthState] = useState<AuthState>({
    isLoggedIn: false,
    userEmail: null
  });

  useEffect(() => {
    const savedAuth = localStorage.getItem(STORAGE_KEY);
    if (savedAuth) {
      try {
        const parsed = JSON.parse(savedAuth);
        setAuthState(parsed);
      } catch (error) {
        localStorage.removeItem(STORAGE_KEY);
      }
    }
  }, []);

  const login = (email: string, password: string): boolean => {
    if (email === VALID_CREDENTIALS.email && password === VALID_CREDENTIALS.password) {
      const newAuthState = {
        isLoggedIn: true,
        userEmail: email
      };
      setAuthState(newAuthState);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newAuthState));
      return true;
    }
    return false;
  };

  const logout = () => {
    const newAuthState = {
      isLoggedIn: false,
      userEmail: null
    };
    setAuthState(newAuthState);
    localStorage.removeItem(STORAGE_KEY);
  };

  return {
    ...authState,
    login,
    logout
  };
};