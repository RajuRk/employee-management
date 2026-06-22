import { createContext, useContext } from "react";
import type { User, Login, RegisterData } from "../types/auth";

export interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: Login) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  register: (
    userData: RegisterData,
    avatarFile?: File,
  ) => Promise<{ success: boolean; error?: string }>;
  loadUserFromStorage: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | null>(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
