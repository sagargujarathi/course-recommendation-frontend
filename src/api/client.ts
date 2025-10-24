// Simple API client for the student course recommendation backend
// Uses Vite env var VITE_API_URL. Example: http://localhost:8000

export const API_BASE = (
  import.meta as unknown as { env?: Record<string, unknown> }
)?.env?.["VITE_API_URL"]
  ? String(
      (import.meta as unknown as { env?: Record<string, unknown> }).env![
        "VITE_API_URL"
      ]
    ).replace(/\/$/, "")
  : "";

export interface SignupPayload {
  username: string;
  password: string;
  email?: string;
}
export interface LoginPayload {
  username: string;
  password: string;
}
export interface PredictPayload {
  rollNumber: string;
  courseCode: string;
  features?: Record<string, unknown>;
}
export interface RecommendPayload {
  roll_no: string;
  top_n?: number;
  leetcode_rank?: number;
}

export interface HealthResponse {
  status: string;
  model?: Record<string, unknown>;
}
export interface SignupResponse {
  success: boolean;
  message: string;
}
export interface LoginResponse {
  success: boolean;
  message: string;
  token?: string;
}
export interface PredictResponse {
  grade: string | number;
  message?: string;
}
export interface RecommendResponse {
  student?: Record<string, unknown>;
  analysis?: Record<string, unknown>;
  trend?: unknown;
  courses?: Array<Record<string, unknown>>;
}

async function request<T>(
  path: string,
  options?: RequestInit & { json?: unknown }
): Promise<T> {
  const url = `${API_BASE}${path}`;
  const storedToken =
    typeof window !== "undefined" ? localStorage.getItem("authToken") : null;
  const headers: HeadersInit = {
    "Content-Type": "application/json",
    ...(options?.headers || {}),
    ...(storedToken ? { Authorization: `Bearer ${storedToken}` } : {}),
  };
  const res = await fetch(url, {
    method: options?.method || "GET",
    headers,
    body:
      options?.json !== undefined
        ? JSON.stringify(options.json as object)
        : options?.body,
    credentials: "include",
  });
  const text = await res.text();
  const data = text ? (JSON.parse(text) as T) : ({} as T);
  if (!res.ok) {
    const message =
      (data as unknown as { message?: string })?.message ||
      `Request failed: ${res.status}`;
    throw new Error(message);
  }
  return data;
}

export const api = {
  health: () => request<HealthResponse>(`/health`),
  signup: (payload: SignupPayload) =>
    request<SignupResponse>(`/signup`, {
      method: "POST",
      json: payload as unknown,
    }),
  login: (payload: LoginPayload) =>
    request<LoginResponse>(`/login`, {
      method: "POST",
      json: payload as unknown,
    }),
  predict: (payload: PredictPayload) =>
    request<PredictResponse>(`/predict`, {
      method: "POST",
      json: payload as unknown,
    }),
  recommend: (payload: RecommendPayload) =>
    request<RecommendResponse>(`/recommend`, {
      method: "POST",
      json: payload as unknown,
    }),
};

export function getApiBaseForDisplay() {
  return API_BASE || "(same origin)";
}

// Auth token helpers (localStorage key: authToken)
export function setAuthToken(token: string | null) {
  if (typeof window === "undefined") return;
  if (token === null) localStorage.removeItem("authToken");
  else localStorage.setItem("authToken", token);
}

export function getAuthToken() {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("authToken");
}

export function clearAuthToken() {
  if (typeof window === "undefined") return;
  localStorage.removeItem("authToken");
}
