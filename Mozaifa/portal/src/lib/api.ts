import axios, { AxiosError, InternalAxiosRequestConfig } from "axios";
import { cookies } from "next/headers";

// Queue for multiple concurrent 401s
let isRefreshing = false;
let failedQueue: {
  resolve: (value?: unknown) => void;
  reject: (err?: any) => void;
}[] = [];

const processQueue = (error?: any) => {
  failedQueue.forEach((p) => (error ? p.reject(error) : p.resolve()));
  failedQueue = [];
};

// ---------------------
// Device ID helpers
// ---------------------

export const getClientDeviceId = () => {
  let deviceId = localStorage.getItem("deviceId");
  if (!deviceId) {
    deviceId = crypto.randomUUID();
    localStorage.setItem("deviceId", deviceId);
  }
  return deviceId;
};

export const getServerDeviceId = async () => {
  const cookieStore = await cookies();
  let deviceId = cookieStore.get("deviceId")?.value;
  if (!deviceId) deviceId = crypto.randomUUID();
  return deviceId;
};

// ---------------------
// SSR API client
// ---------------------

export const createServerApi = async () => {
  const cookieStore = await cookies();
  const cookieHeader = cookieStore
    .getAll()
    .map((c) => `${c.name}=${c.value}`)
    .join("; ");
  const deviceId = await getServerDeviceId();

  const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL,
    headers: { Cookie: cookieHeader, "x-device-id": deviceId },
    withCredentials: true,
  });

  const refreshClient = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL,
    headers: { Cookie: cookieHeader, "x-device-id": deviceId },
    withCredentials: true,
  });

  api.interceptors.response.use(
    (res) => res,
    async (error: AxiosError) => {
      const originalRequest = error.config as InternalAxiosRequestConfig & {
        _retry?: boolean;
      };
      const backendCode = (error.response?.data as any)?.code;

      const shouldRefresh =
        error.response?.status === 401 &&
        (backendCode === "TOKEN_EXPIRED" ||
          backendCode === "UNAUTHORIZED_TOKEN");

      if (!shouldRefresh) return Promise.reject(error);
      if (originalRequest._retry) return Promise.reject(error);
      if (originalRequest.url?.includes("/seller/refresh-token"))
        return Promise.reject(error);

      originalRequest._retry = true;

      try {
        const refreshRes = await refreshClient.post("/seller/refresh-token");
        const newToken = refreshRes.data.accessToken;

        originalRequest.headers = originalRequest.headers ?? {};
        originalRequest.headers["Authorization"] = `Bearer ${newToken}`;

        return api(originalRequest);
      } catch (err) {
        return Promise.reject(err);
      }
    },
  );

  return api;
};

// ---------------------
// SPA API client
// ---------------------

export const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  withCredentials: true,
});

const refreshClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  withCredentials: true,
});

// Attach deviceId to every SPA request
apiClient.interceptors.request.use((config) => {
  config.headers = config.headers ?? {};
  config.headers["x-device-id"] = getClientDeviceId();
  return config;
});

// SPA response interceptor
apiClient.interceptors.response.use(
  (res) => res,
  async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & {
      _retry?: boolean;
    };
    const backendCode = (error.response?.data as any)?.code;

    const shouldRefresh =
      error.response?.status === 401 &&
      (backendCode === "TOKEN_EXPIRED" || backendCode === "UNAUTHORIZED_TOKEN");

    if (!shouldRefresh) return Promise.reject(error);
    if (originalRequest._retry) return Promise.reject(error);
    if (originalRequest.url?.includes("/seller/refresh-token"))
      return Promise.reject(error);

    if (isRefreshing) {
      return new Promise((resolve, reject) => {
        failedQueue.push({ resolve, reject });
      }).then(() => apiClient(originalRequest));
    }

    originalRequest._retry = true;
    isRefreshing = true;

    try {
      const refreshRes = await refreshClient.post(
        "/seller/refresh-token",
        null,
        {
          headers: { "x-device-id": getClientDeviceId() },
        },
      );

      const newToken = refreshRes.data.accessToken;
      originalRequest.headers = originalRequest.headers ?? {};
      originalRequest.headers["Authorization"] = `Bearer ${newToken}`;

      processQueue();
      return apiClient(originalRequest);
    } catch (err) {
      processQueue(err);
      return Promise.reject(err);
    } finally {
      isRefreshing = false;
    }
  },
);
