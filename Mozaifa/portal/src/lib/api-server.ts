// import axios, { AxiosError, InternalAxiosRequestConfig } from "axios";
// import { cookies } from "next/headers";

// export async function createServerApi() {
//   const cookieStore = await cookies();
//   const cookieHeader = cookieStore
//     .getAll()
//     .map((c) => `${c.name}=${c.value}`)
//     .join("; ");

//   const api = axios.create({
//     baseURL: process.env.NEXT_PUBLIC_API_URL,
//     headers: { Cookie: cookieHeader },
//     withCredentials: true,
//   });

//   api.interceptors.response.use(
//     (res) => res,
//     async (error: AxiosError) => {
//       const originalRequest = error.config as InternalAxiosRequestConfig & {
//         _retry?: boolean;
//       };
//       const backendCode = (error.response?.data as any)?.code;

//       const shouldRefresh =
//         error.response?.status === 401 &&
//         (backendCode === "TOKEN_EXPIRED" ||
//           backendCode === "UNAUTHORIZED_TOKEN");

//       if (!shouldRefresh) throw error;
//       if (originalRequest._retry) throw error;

//       originalRequest._retry = true;

//       // Call internal Next.js refresh route
//       const refreshRes = await fetch(
//         `${process.env.NEXT_PUBLIC_SITE_URL}/refresh-token`,
//         {
//           method: "POST",
//           headers: { cookie: cookieHeader },
//         },
//       );

//       if (!refreshRes.ok) throw new Error("SSR refresh failed");

//       return api(originalRequest); // retry original request
//     },
//   );

//   return api;
// }

// import axios, { AxiosError, InternalAxiosRequestConfig } from "axios";
// import { cookies } from "next/headers";
// import { v4 as uuidv4 } from "uuid";

// export async function createServerApi() {
//   const cookieStore = await cookies();
//   const cookieHeader = cookieStore
//     .getAll()
//     .map((c) => `${c.name}=${c.value}`)
//     .join("; ");

//   let deviceId = cookieStore.get("deviceId")?.value;
//   if (!deviceId) deviceId = uuidv4();

//   const api = axios.create({
//     baseURL: process.env.NEXT_PUBLIC_API_URL,
//     headers: { Cookie: cookieHeader, "x-device-id": deviceId },
//     withCredentials: true,
//   });

//   // Separate refresh client
//   const refreshClient = axios.create({
//     baseURL: process.env.NEXT_PUBLIC_API_URL,
//     headers: { Cookie: cookieHeader, "x-device-id": deviceId },
//     withCredentials: true,
//   });

//   api.interceptors.response.use(
//     (res) => res,
//     async (error: AxiosError) => {
//       const originalRequest = error.config as InternalAxiosRequestConfig & {
//         _retry?: boolean;
//       };
//       const backendCode = (error.response?.data as any)?.code;

//       const shouldRefresh =
//         error.response?.status === 401 &&
//         (backendCode === "TOKEN_EXPIRED" ||
//           backendCode === "UNAUTHORIZED_TOKEN");

//       if (!shouldRefresh) throw error;
//       if (originalRequest._retry) throw error;

//       originalRequest._retry = true;

//       // ⚠ Use separate client for refresh
//       const refreshRes = await refreshClient.post("/seller/refresh-token");
//       if (refreshRes.status !== 200) throw new Error("SSR refresh failed");

//       return api(originalRequest);
//     },
//   );

//   return api;
// }

// lib/api-server.ts
import axios, { AxiosError, InternalAxiosRequestConfig } from "axios";
import { cookies } from "next/headers";

export async function createServerApi() {
  const cookieStore = await cookies();

  const cookieHeader = cookieStore
    .getAll()
    .map((c) => `${c.name}=${c.value}`)
    .join("; ");

  let deviceId = cookieStore.get("deviceId")?.value;

  if (!deviceId) {
    deviceId = crypto.randomUUID(); // no uuid package needed
  }

  const api = axios.create({
    baseURL: process.env.API_BASE_URL,
    headers: {
      Cookie: cookieHeader,
      "x-device-id": deviceId,
    },
    withCredentials: true,
  });

  const refreshClient = axios.create({
    baseURL: process.env.API_BASE_URL,
    headers: {
      Cookie: cookieHeader,
      "x-device-id": deviceId,
    },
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

      if (!shouldRefresh || originalRequest._retry) {
        throw error;
      }

      originalRequest._retry = true;

      try {
        await refreshClient.post("/seller/refresh-token");
        return api(originalRequest);
      } catch (refreshError) {
        // very important — do NOT swallow
        throw refreshError;
      }
    },
  );

  return api;
}
