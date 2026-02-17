// import axios, { AxiosError, InternalAxiosRequestConfig } from "axios";

// let isRefreshing = false;

// // ✅ Fix: resolve accepts optional value
// let failedQueue: {
//   resolve: (value?: unknown) => void;
//   reject: (err: any) => void;
// }[] = [];

// const processQueue = (error?: any) => {
//   failedQueue.forEach((p) => (error ? p.reject(error) : p.resolve()));
//   failedQueue = [];
// };

// export const apiClient = axios.create({
//   baseURL: process.env.NEXT_PUBLIC_API_URL,
//   withCredentials: true,
// });

// apiClient.interceptors.response.use(
//   (res) => res,
//   async (error: AxiosError) => {
//     const originalRequest = error.config as InternalAxiosRequestConfig & {
//       _retry?: boolean;
//     };
//     const backendCode = (error.response?.data as any)?.code;

//     const shouldRefresh =
//       error.response?.status === 401 &&
//       (backendCode === "TOKEN_EXPIRED" || backendCode === "UNAUTHORIZED_TOKEN");

//     if (!shouldRefresh) return Promise.reject(error);

//     if (isRefreshing) {
//       return new Promise((resolve, reject) => {
//         failedQueue.push({ resolve, reject });
//       }).then(() => apiClient(originalRequest));
//     }

//     originalRequest._retry = true;
//     isRefreshing = true;

//     try {
//       await apiClient.post("/refresh-token"); // backend handles rotation
//       processQueue();
//       return apiClient(originalRequest);
//     } catch (err) {
//       processQueue(err);
//       window.location.href = "/login";
//       return Promise.reject(err);
//     } finally {
//       isRefreshing = false;
//     }
//   },
// );

import axios, { AxiosError, InternalAxiosRequestConfig } from "axios";

let isRefreshing = false;
let failedQueue: {
  resolve: (value?: unknown) => void;
  reject: (err: any) => void;
}[] = [];

const processQueue = (error?: any) => {
  failedQueue.forEach((p) => (error ? p.reject(error) : p.resolve()));
  failedQueue = [];
};

// Generate or read deviceId from localStorage (SPA)
const getDeviceId = () => {
  let deviceId = localStorage.getItem("deviceId");
  if (!deviceId) {
    deviceId = crypto.randomUUID();
    localStorage.setItem("deviceId", deviceId);
  }
  return deviceId;
};

export const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  withCredentials: true,
});

// Attach deviceId to every request
apiClient.interceptors.request.use((config) => {
  config.headers = config.headers ?? {};
  config.headers["x-device-id"] = getDeviceId();
  return config;
});

// ✅ Separate refresh client without interceptors
const refreshClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  withCredentials: true,
});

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

    if (isRefreshing) {
      return new Promise((resolve, reject) => {
        failedQueue.push({ resolve, reject });
      }).then(() => apiClient(originalRequest));
    }

    originalRequest._retry = true;
    isRefreshing = true;

    try {
      // Use separate client for refresh
      await refreshClient.post("/seller/refresh-token", null, {
        headers: { "x-device-id": getDeviceId() },
      });
      processQueue();
      return apiClient(originalRequest);
    } catch (err) {
      processQueue(err);
      // optional: redirect to login
      return Promise.reject(err);
    } finally {
      isRefreshing = false;
    }
  },
);
