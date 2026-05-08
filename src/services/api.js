import axios from "axios";

/**
 * API base URL (must end with `/api` exactly once).
 *
 * - `VITE_API_URL` set → normalized (never duplicates `/api`).
 * - Dev + empty env → `http://127.0.0.1:8000/api` (calls Laravel directly; avoids Vite 7 dev
 *   proxy issues that can return 404 on `/api/*`).
 * - Prod build + empty env → `/api` (same-origin if you host SPA behind same domain).
 */
function resolveApiBaseUrl() {
  const raw = import.meta.env.VITE_API_URL?.trim() ?? "";
  if (raw) {
    const base = raw.replace(/\/+$/, "");
    return base.endsWith("/api") ? base : `${base}/api`;
  }
  if (import.meta.env.DEV) {
    return "http://127.0.0.1:8000/api";
  }
  return "/api";
}

const API = axios.create({
  baseURL: resolveApiBaseUrl(),
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: false,
});

API.interceptors.request.use((config) => {
  const token =
    localStorage.getItem("token") || localStorage.getItem("auth_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default API;
