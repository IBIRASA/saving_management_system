import axios from "axios";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:4000";

const api = axios.create({
  baseURL: API_BASE,
  headers: { "Content-Type": "application/json" } as any,
});

api.interceptors.request.use((config: any = {}) => {
  const token = typeof window !== "undefined" ? localStorage.getItem("jwt") : null;
  const deviceId = typeof window !== "undefined" ? localStorage.getItem("deviceId") : null;

  config.headers = config.headers || {};

  if (token) config.headers["Authorization"] = `Bearer ${token}`;
  if (deviceId) config.headers["X-Device-Id"] = deviceId;

  return config;
});

export default api;