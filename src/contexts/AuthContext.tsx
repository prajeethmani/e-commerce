import { createContext, ReactNode, useContext, useState } from 'react';

interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'customer';
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  register: (name: string, email: string, password: string) => Promise<boolean>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  const login = async (email: string, password: string): Promise<boolean> => {
    // Dummy login - in real app, call API
    // Admin: admin@leafycorner.com / admin123
    // User: user@example.com / user123
    
    if (email === 'admin@leafycorner.com' && password === 'admin123') {
      setUser({
        id: 1,
        name: 'Admin User',
        email: 'admin@leafycorner.com',
        role: 'admin'
      });
      return true;
    } else if (email === 'user@example.com' && password === 'user123') {
      setUser({
        id: 2,
        name: 'John Doe',
        email: 'user@example.com',
        role: 'customer'
      });
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
  };

  const register = async (name: string, email: string, password: string): Promise<boolean> => {
    // Dummy registration
    setUser({
      id: Date.now(),
      name,
      email,
      role: 'customer'
    });
    return true;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isAdmin: user?.role === 'admin',
        login,
        logout,
        register
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
