import { useState, useEffect, ReactNode } from "react";
import type { User, Login, RegisterData } from "../types/auth";
import { authServices } from "../services/authService";
import { AuthContext } from "./AuthContext";

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(() => {
    return !!localStorage.getItem("token");
  });

  const loadUserFromStorage = async () => {
    const token = localStorage.getItem("token");
    if (token) {
      try {
        const response = await authServices.verifyToken(token);
        if (response.success && response.data) {
          setUser(response.data);
        } else {
          localStorage.removeItem("token");
          setUser(null);
        }
      } catch (error) {
        console.log(error);
        localStorage.removeItem("token");
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    }
  };

  useEffect(() => {
    loadUserFromStorage();
  }, []);

  const login = async (credentials: Login) => {
    try {
      setIsLoading(true);
      const loggedInUser = await authServices.login(credentials);
      localStorage.setItem("token", loggedInUser.email);
      setUser(loggedInUser);
      return { success: true };
    } catch (error: any) {
      return { success: false, error: error.message };
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  const register = async (userData: RegisterData, avatarFile?: File) => {
    try {
      setIsLoading(true);
      const registeredUser = await authServices.register(userData, avatarFile);
      localStorage.setItem("token", registeredUser.email);
      setUser(registeredUser);
      return { success: true };
    } catch (error: any) {
      return { success: false, error: error.message };
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: !!user,
        login,
        logout,
        register,
        loadUserFromStorage,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
