'use client';

import { createContext, useContext, useEffect, ReactNode, useState } from 'react';
import { IUsuario } from '@/interfaces/IUsuario';
import { getMeInfo } from '@/services/accountService';
import { jwtDecode } from 'jwt-decode';

type AuthContextType = {
  usuario: IUsuario | null;
  token: string | null;
  isAdmin: boolean;
  isLoading: boolean;
  login: (token: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [ usuario, setUsuario ] = useState<IUsuario | null>(null);
  const [ token, setToken ] = useState<string | null>(null);
  const [ isAdmin, setIsAdmin ] = useState<boolean>(false);
  const [ isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const storedAuth = localStorage.getItem('auth_session');
    if (storedAuth) {
      const parsedAuth = JSON.parse(storedAuth);
      setToken(parsedAuth.token)
    } else {
      setIsLoading(false);
    }

    console.log('cargo de local storage')
  }, []);

  useEffect(() => {
    const loadMeInfo = async (token: string) => {
      try {
        const decoded = jwtDecode<{ roles: string[] }>(token);
        const user = await getMeInfo(token);
        setUsuario(user);
        setIsAdmin(decoded.roles.includes('admin'));
        setIsLoading(false)
      } catch (error) {
        setIsLoading(false);
        setIsAdmin(false);
        logout();
      }
    }

    if (token) {
      loadMeInfo(token);
    } else {
      setUsuario(null);
      setIsAdmin(false);
    }
  }, [token]);

  const login = (token: string) => {
    localStorage.setItem('auth_session', JSON.stringify({ token: token }));
    setToken(token);
  };

  const logout = () => {
    localStorage.removeItem('auth_session');
    setToken(null);
  };

  return (
    <AuthContext value={{ usuario, token, isAdmin, isLoading, login, logout}}>{children}</AuthContext>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe usarse dentro de un AuthProvider');
  }
  return context;
};