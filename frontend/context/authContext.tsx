'use client';

import { createContext, useContext, useEffect, ReactNode, useState } from 'react';
import { IUsuario } from '@/interfaces/IUsuario';
import { useGetMe, useLogoutUser } from '@/hooks/accountsHook';

type AuthContextType = {
  usuario: IUsuario | null;
  isAdmin: boolean;
  isLoading: boolean;
  login: () => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [ usuario, setUsuario ] = useState<IUsuario | null>(null);
  const [ isAdmin, setIsAdmin ] = useState<boolean>(false);
  const [ isLoading, setIsLoading] = useState<boolean>(true);
  const { getMe, data: user, error: getMeError } = useGetMe();
  const { logout: logoutUser } = useLogoutUser();

  useEffect(() => {
    if (user) {
      setUsuario({...user});
      setIsAdmin(user.isAdmin);
      setIsLoading(false);
    }
  }, [user]);

  useEffect(() => {
    if (getMeError) {
      setIsLoading(false);
      setIsAdmin(false);
      setUsuario(null);
    }
  }, [getMeError]);

  useEffect(() => {
    getMe();
  }, []);

  const login = () => {
    getMe();
  };

  const logout = () => {
    logoutUser().then(() => {
      setUsuario(null);
      setIsAdmin(false);
    });
  };

  return (
    <AuthContext value={{ usuario, isAdmin, isLoading, login, logout}}>{children}</AuthContext>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe usarse dentro de un AuthProvider');
  }
  return context;
};