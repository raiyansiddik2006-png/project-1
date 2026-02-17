// import axios from "axios";
// import { getDeviceId } from "@/utils/deviceid";

// const api = axios.create({
//   baseURL: "http://localhost:4000/api/v1",
//   withCredentials: true, // send httpOnly cookies automatically
//   headers: {
//     "Content-Type": "application/json",
//     "x-device-id": getDeviceId(),
//   },
// });

// let isRefreshing = false;
// let failedQueue: any[] = [];

// const processQueue = (error: any) => {
//   failedQueue.forEach(({ resolve, reject }) => {
//     if (error) reject(error);
//     else resolve();
//   });
//   failedQueue = [];
// };

// api.interceptors.response.use(
//   (response) => response,
//   async (error) => {
//     const originalRequest = error.config;

//     if (
//       error.response &&
//       error.response.status === 401 &&
//       !originalRequest._retry
//     ) {
//       const code = error.response.data?.code;

//       // Only refresh for TOKEN_EXPIRED or UNAUTHORIZED_TOKEN
//       if (code === "TOKEN_EXPIRED" || code === "UNAUTHORIZED_TOKEN") {
//         if (isRefreshing) {
//           // Queue requests during refresh
//           return new Promise((resolve, reject) => {
//             failedQueue.push({ resolve, reject });
//           }).then(() => api(originalRequest));
//         }

//         originalRequest._retry = true;
//         isRefreshing = true;

//         try {
//           // Call refresh endpoint
//           await api.post("/seller/refresh-token"); // backend sets new accessToken cookie

//           processQueue(null); // retry queued requests
//           return api(originalRequest); // retry original request
//         } catch (err) {
//           processQueue(err); // reject queued requests if refresh fails
//           return Promise.reject(err);
//         } finally {
//           isRefreshing = false;
//         }
//       }
//     }

//     return Promise.reject(error);
//   },
// );

// export default api;

// import axios from "axios";
// import { getDeviceId } from "@/utils/deviceid";

// interface FailedRequest {
//   resolve: (value?: void) => void; // <-- changed from unknown
//   reject: (error?: unknown) => void;
// }

// const api = axios.create({
//   baseURL: "http://localhost:4000/api/v1",
//   withCredentials: true,
//   headers: {
//     "Content-Type": "application/json",
//     "x-device-id": await getDeviceId(),
//   },
// });

// let isRefreshing = false;
// let failedQueue: FailedRequest[] = [];

// const processQueue = (error: unknown | null) => {
//   failedQueue.forEach(({ resolve, reject }) => {
//     if (error) reject(error);
//     else resolve();
//   });
//   failedQueue = [];
// };

// api.interceptors.response.use(
//   (response) => response,
//   async (error) => {
//     const originalRequest = error.config;

//     if (
//       error.response &&
//       error.response.status === 401 &&
//       !originalRequest._retry
//     ) {
//       const code = error.response.data?.code;

//       if (code === "TOKEN_EXPIRED" || code === "UNAUTHORIZED_TOKEN") {
//         if (isRefreshing) {
//           return new Promise<void>((resolve, reject) => {
//             failedQueue.push({ resolve, reject });
//           }).then(() => api(originalRequest));
//         }

//         originalRequest._retry = true;
//         isRefreshing = true;

//         try {
//           await api.post("/seller/refresh-token");
//           processQueue(null);
//           return api(originalRequest);
//         } catch (err) {
//           processQueue(err);
//           return Promise.reject(err);
//         } finally {
//           isRefreshing = false;
//         }
//       }
//     }

//     return Promise.reject(error);
//   },
// );

// export default api;

// lib/api.ts
"use client";

import axios, { AxiosError, AxiosRequestConfig } from "axios";
import { getDeviceId } from "@/utils/deviceid";

interface FailedRequest {
  resolve: (value?: unknown) => void;
  reject: (error?: unknown) => void;
}

let isRefreshing = false;
let failedQueue: FailedRequest[] = [];

const processQueue = (error: unknown | null) => {
  failedQueue.forEach(({ resolve, reject }) => {
    if (error) reject(error);
    else resolve();
  });
  failedQueue = [];
};

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api/v1",
  withCredentials: true,
  headers: { "Content-Type": "application/json" },
});

// Attach device ID dynamically
api.interceptors.request.use(async (config: AxiosRequestConfig) => {
  const deviceId = await getDeviceId();
  if (config.headers) config.headers["x-device-id"] = deviceId;
  else config.headers = { "x-device-id": deviceId };
  return config;
});

// Handle token refresh
api.interceptors.response.use(
  (res) => res,
  async (
    error: AxiosError & { config?: AxiosRequestConfig & { _retry?: boolean } },
  ) => {
    const originalRequest = error.config;

    if (
      error.response &&
      error.response.status === 401 &&
      !originalRequest?._retry
    ) {
      const code = (error.response.data as any)?.code;

      if (code === "TOKEN_EXPIRED" || code === "UNAUTHORIZED_TOKEN") {
        if (isRefreshing) {
          return new Promise((resolve, reject) => {
            failedQueue.push({ resolve, reject });
          }).then(() => api(originalRequest));
        }

        originalRequest!._retry = true;
        isRefreshing = true;

        try {
          await api.post("/seller/refresh-token");
          processQueue(null);
          return api(originalRequest);
        } catch (err) {
          processQueue(err);
          return Promise.reject(err);
        } finally {
          isRefreshing = false;
        }
      }
    }

    return Promise.reject(error);
  },
);

export default api;
