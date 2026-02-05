/**
 * Authentication Context
 * 
 * Provides authentication state and methods (login, register, logout, getProfile)
 * to the entire application. Manages user session and localStorage persistence.
 */

import React, { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../api/axios';
import type { AuthContextType } from './interfaces/authContext.interface';
import type { User } from '../interfaces/user.interface';

const AuthContext = createContext<AuthContextType | undefined>(undefined);
const API_ROUTE = '/users';


export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check authentication status on component mount
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await api.get(`${API_ROUTE}/profile`, {
          withCredentials: true,
        });

        const userData = response.data.data;
        setUser(userData);
        localStorage.setItem('user', JSON.stringify(userData));
      } catch {
        // User is not authenticated, clear any stale data
        setUser(null);
        localStorage.removeItem('user');
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, []);

  /**
   * Fetches the current user's profile from the server
   * 
   * @returns {Promise<User>} The user profile data
   * @throws {Error} If the request fails
   */
  const getProfile = async (): Promise<User> => {
    try {
      const response = await api.get(`${API_ROUTE}/profile`);
      const userData = response.data.data;

      setUser(userData);
      localStorage.setItem('user', JSON.stringify(userData));

      return userData;
    }
    catch (error) {
      throw error;
    }
  };

  /**
   * Authenticates a user with email and password
   * 
   * @param {string} email - User's email address
   * @param {string} password - User's password
   * @returns {Promise<User>} The authenticated user data
   * @throws {Error} If authentication fails
   */
  const login = async (email: string, password: string): Promise<User> => {
    try {
      const response = await api.post(`${API_ROUTE}/login`, {
        email,
        password,
      });

      const userData = response.data.data;
      setUser(userData);
      localStorage.setItem('user', JSON.stringify(userData));

      return userData;
    }
    catch (error) {
      throw error;
    }
  };

  /**
   * Registers a new user account
   * 
   * @param {string} name - User's full name
   * @param {string} email - User's email address
   * @param {string} password - User's password
   * @param {string} confirmPassword - Password confirmation
   * @returns {Promise<User>} The newly registered user data
   * @throws {Error} If registration fails
   */
  const register = async (
    name: string,
    email: string,
    password: string,
    confirmPassword: string
  ): Promise<User> => {
    try {
      const response = await api.post(`${API_ROUTE}/register`, {
        name,
        email,
        password,
        confirmPassword,
      });

      const userData = response.data.data;
      setUser(userData);
      localStorage.setItem('user', JSON.stringify(userData));

      return userData;
    }
    catch (error) {
      throw error;
    }
  };

  /**
   * Logs out the current user
   * 
   * Clears user state and localStorage, regardless of whether the API call succeeds.
   * 
   * @throws {Error} If the logout API call fails (but state is still cleared)
   */
  const logout = async (): Promise<void> => {
    try {
      await api.post(`${API_ROUTE}/logout`);
    } catch (error) {
      // Continue with logout even if API call fails
      console.warn("Logout API failed, continuing client logout.");

    } finally {
      // Clear user state and localStorage
      setUser(null);
      localStorage.removeItem('user');
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        getProfile,
        login,
        register,
        logout,
        isLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

/**
 * Custom hook to access the authentication context
 * 
 * @returns {AuthContextType} The authentication context value
 * @throws {Error} If used outside of an AuthProvider
 */
export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}