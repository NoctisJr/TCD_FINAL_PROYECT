import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import type { User } from '../types/index';
import * as authApi from '../api/auth';

interface UserContextType {
  user: User | null;
  token: string | null;
  loading: boolean;
  error: string | null;
  register: (name: string, lastname: string, email: string, password: string) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
  isAdmin: boolean;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('auth_token'));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (token) {
      setLoading(true);
      authApi.getCurrentUser(token)
        .then(u => setUser(u))
        .catch(() => {
          localStorage.removeItem('auth_token');
          setToken(null);
        })
        .finally(() => setLoading(false));
    }
  }, [token]);

  const register = async (name: string, lastname: string, email: string, password: string) => {
    setLoading(true);
    setError(null);
    try {
      await authApi.register(name, lastname, email, password);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Error al registrarse');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const login = async (email: string, password: string) => {
    setLoading(true);
    setError(null);
    try {
      const { token: newToken } = await authApi.login(email, password);
      localStorage.setItem('auth_token', newToken);
      setToken(newToken);
      const user = await authApi.getCurrentUser(newToken);
      setUser(user);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Credenciales incorrectas');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('auth_token');
    setToken(null);
    setUser(null);
  };

  const value: UserContextType = {
    user,
    token,
    loading,
    error,
    register,
    login,
    logout,
    isAuthenticated: !!user,
    isAdmin: user?.role === 'ADMIN' ?? false,
  };

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

export function useUser() {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error('useUser must be called inside UserProvider');
  return ctx;
}
