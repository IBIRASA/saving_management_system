import axios, { AxiosRequestConfig } from "axios";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:4000";

const api = axios.create({
  baseURL: API_BASE,
  // cast so TypeScript won't complain during build
  headers: { "Content-Type": "application/json" } as any,
});

api.interceptors.request.use((config: AxiosRequestConfig = {}) => {
  const token = localStorage.getItem("jwt");
  const deviceId = localStorage.getItem("deviceId");

  // Normalize headers to a plain object then reassign (safe for axios)
  const baseHeaders = (config.headers as Record<string, string> | undefined) ?? {};

  const headers: Record<string, string> = {
    ...baseHeaders,
  };

  if (token) headers["Authorization"] = `Bearer ${token}`;
  if (deviceId) headers["X-Device-Id"] = deviceId;

  config.headers = headers as any;
  return config;
});

export default api;