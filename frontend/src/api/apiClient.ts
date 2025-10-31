import axios from "axios";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:4000";

const api = axios.create({
  baseURL: API_BASE,
  headers: { "Content-Type": "application/json" },
});

api.interceptors.request.use((config) => {
  const cfg = config ?? {};
  const headers = (cfg.headers as Record<string, string> | undefined) ?? {};
  const token = localStorage.getItem("jwt");
  const deviceId = localStorage.getItem("deviceId");

  if (token) headers["Authorization"] = `Bearer ${token}`;
  if (deviceId) headers["X-Device-Id"] = deviceId;

  cfg.headers = headers;
  return cfg;
});

export default api;

const t = localStorage.getItem("jwt");
if (t) console.log(JSON.parse(atob(t.split('.')[1])));