import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type UserRole = 'customer' | 'salesperson' | 'administrator';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  isAuthenticated: boolean;
}

interface UserContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  switchRole: (role: UserRole) => void; // For demo purposes
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const useUser = () => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};

interface UserProviderProps {
  children: ReactNode;
}

export const UserProvider: React.FC<UserProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // Check for saved user session
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    // Demo login logic - in real app, this would call your auth API
    const demoUsers = {
      'customer@deck12.com': { role: 'customer' as UserRole, name: 'John Customer' },
      'salesperson@deck12.com': { role: 'salesperson' as UserRole, name: 'Sarah Sales' },
      'admin@deck12.com': { role: 'administrator' as UserRole, name: 'Alex Admin' }
    };

    const userInfo = demoUsers[email as keyof typeof demoUsers];
    if (userInfo && password === 'demo123') {
      const newUser: User = {
        id: Math.random().toString(36).substr(2, 9),
        name: userInfo.name,
        email,
        role: userInfo.role,
        isAuthenticated: true
      };
      
      setUser(newUser);
      localStorage.setItem('currentUser', JSON.stringify(newUser));
      return true;
    }
    
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('currentUser');
  };

  const switchRole = (role: UserRole) => {
    if (user) {
      const updatedUser = { ...user, role };
      setUser(updatedUser);
      localStorage.setItem('currentUser', JSON.stringify(updatedUser));
    }
  };

  return (
    <UserContext.Provider value={{ user, login, logout, switchRole }}>
      {children}
    </UserContext.Provider>
  );
};