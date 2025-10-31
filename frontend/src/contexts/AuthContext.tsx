import{ createContext, useContext, useEffect, useState, type ReactNode } from "react";
import api from "../api/apiClient";
import { v4 as uuidv4 } from "uuid";

type UserDTO = { id: string; email: string; deviceVerified: boolean };

type AuthContextType = {
  user: UserDTO | null;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserDTO | null>(null);

  useEffect(() => {
    let did = localStorage.getItem("deviceId");
    if (!did) {
      did = uuidv4();
      localStorage.setItem("deviceId", did);
    }
  }, []);

  async function login(email: string, password: string) {
    const res = await api.post("/auth/login", { email, password });
    const { token, user: userDto } = res.data;
    localStorage.setItem("jwt", token);
    setUser(userDto);
  }

  async function register(email: string, password: string) {
    const res = await api.post("/auth/register", { email, password });
    const { token, user: userDto } = res.data;
    localStorage.setItem("jwt", token);
    setUser(userDto);
  }

  function logout() {
    localStorage.removeItem("jwt");
    setUser(null);
  }

  useEffect(() => {
    const token = localStorage.getItem("jwt");
    if (!token) return;
    (async () => {
      try {
        const res = await api.get("/auth/me");
        setUser(res.data.user);
      } catch {
        logout();
      }
    })();
  }, []);

  // idle logout (30 minutes)
  useEffect(() => {
    let timer: any;
    const reset = () => {
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => logout(), 30 * 60 * 1000);
    };
    window.addEventListener("mousemove", reset);
    window.addEventListener("keydown", reset);
    reset();
    return () => {
      window.removeEventListener("mousemove", reset);
      window.removeEventListener("keydown", reset);
      if (timer) clearTimeout(timer);
    };
  }, []);

  return <AuthContext.Provider value={{ user, login, register, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}