import React, { createContext, useContext, useState, useEffect } from 'react';
import { loginUser, registerUser, getCurrentUser } from '../services/api';

export type UserRole = 'STUDENT' | 'FACULTY' | 'UNIVERSITY_ADMIN' | 'INDUSTRY' | 'ADMIN' | 'CITIZEN' | 'NGO';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  institution?: string;
  universityId?: string;
  department?: string;
  organization?: string;
  companyName?: string;
  industryDomain?: string[];
  skills?: string[];
  interests?: string[];
  technologies?: string[];
  expertise?: string[];
  researchAreas?: string[];
  location?: string;
  innovationScore?: number;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (data: any) => Promise<void>;
  logout: () => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const cached = localStorage.getItem('solutionhub_user');
    return cached ? JSON.parse(cached) : null;
  });
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('solutionhub_token'));
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (token && !user) {
      getCurrentUser().then((u: any) => {
        if (u) setUser(u);
      }).catch(() => {
        logout();
      });
    }
  }, [token]);

  const login = async (email: string, password: string) => {
    setLoading(true);
    try {
      const data = await loginUser({ email, password });
      setToken(data.token);
      setUser(data.user);
      localStorage.setItem('solutionhub_token', data.token);
      localStorage.setItem('solutionhub_user', JSON.stringify(data.user));
    } finally {
      setLoading(false);
    }
  };

  const register = async (userData: any) => {
    setLoading(true);
    try {
      const data = await registerUser(userData);
      setToken(data.token);
      setUser(data.user);
      localStorage.setItem('solutionhub_token', data.token);
      localStorage.setItem('solutionhub_user', JSON.stringify(data.user));
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('solutionhub_token');
    localStorage.removeItem('solutionhub_user');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!token && !!user,
        login,
        register,
        logout,
        loading,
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
