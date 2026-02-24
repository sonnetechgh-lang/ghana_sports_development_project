"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import api from "@/lib/api";
import toast from "react-hot-toast";

interface User {
  id: string;
  fullName: string;
  email: string;
  role: string;
  status: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => Promise<void>;
}

interface RegisterData {
  fullName: string;
  email: string;
  password: string;
  phoneNumber?: string;
  role: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  // Restore session from localStorage on mount
  useEffect(() => {
    const token = localStorage.getItem("gsdp_access_token");
    const storedUser = localStorage.getItem("gsdp_user");
    if (token && storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch {
        localStorage.clear();
      }
    }
    setIsLoading(false);
  }, []);

  const login = useCallback(
    async (email: string, password: string) => {
      const { data } = await api.post("/auth/login", { email, password });
      const result = data.data || data;
      localStorage.setItem("gsdp_access_token", result.accessToken);
      localStorage.setItem("gsdp_refresh_token", result.refreshToken);
      localStorage.setItem("gsdp_user", JSON.stringify(result.user));
      setUser(result.user);
      toast.success(`Welcome back, ${result.user.fullName}!`);
      router.push("/dashboard");
    },
    [router]
  );

  const register = useCallback(
    async (registerData: RegisterData) => {
      const { data } = await api.post("/auth/register", registerData);
      const result = data.data || data;
      localStorage.setItem("gsdp_access_token", result.accessToken);
      localStorage.setItem("gsdp_refresh_token", result.refreshToken);
      localStorage.setItem("gsdp_user", JSON.stringify(result.user));
      setUser(result.user);
      toast.success("Registration successful!");
      router.push("/dashboard");
    },
    [router]
  );

  const logout = useCallback(async () => {
    try {
      await api.post("/auth/logout");
    } catch {
      // ignore
    }
    localStorage.removeItem("gsdp_access_token");
    localStorage.removeItem("gsdp_refresh_token");
    localStorage.removeItem("gsdp_user");
    setUser(null);
    router.push("/login");
    toast.success("Logged out successfully");
  }, [router]);

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: !!user,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
