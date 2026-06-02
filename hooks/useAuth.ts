import { useState, useEffect } from 'react';
import { User, Role } from '../types';

// Mock current user for demonstration purposes
const MOCK_USER: User = {
  id: 'user_123',
  name: 'Ashim',
  phone: '01700000000',
  role: 'admin', // Change to 'member', 'manager', or 'admin' to test
  status: 'active', // Change to 'pending' to see approval screen
};

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate API call to fetch current session
    const fetchUser = setTimeout(() => {
      setUser(MOCK_USER);
      setIsLoading(false);
    }, 500);

    return () => clearTimeout(fetchUser);
  }, []);

  const login = async (phone: string, password: string) => {
    void phone;
    void password;
    // Implement real login logic later
    setUser(MOCK_USER);
  };

  const logout = () => {
    setUser(null);
  };

  const hasRole = (allowedRoles: Role[]) => {
    if (!user) return false;
    return allowedRoles.includes(user.role);
  };

  return {
    user,
    isLoading,
    login,
    logout,
    hasRole,
    isAuthenticated: !!user,
    isPending: user?.status === 'pending',
  };
}
