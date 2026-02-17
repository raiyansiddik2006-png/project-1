// import { v4 as uuidv4 } from "uuid";

// const DEVICE_ID_KEY = "device_id";

// export function getDeviceId(): string {
//   if (typeof window === "undefined") return "";

//   let deviceId = localStorage.getItem(DEVICE_ID_KEY);

//   if (!deviceId) {
//     deviceId = uuidv4();
//     localStorage.setItem(DEVICE_ID_KEY, deviceId);
//   }

//   return deviceId;
// }

// "use client"; // client-safe fallback
// import { v4 as uuidv4 } from "uuid";

// const DEVICE_ID_KEY = "device_id";

// /**
//  * Client-side getDeviceId
//  * Server-side reading must be done in Server Component / API route
//  */
// export function getDeviceId(): string {
//   if (typeof window === "undefined") {
//     // Server cannot create cookies here
//     return "";
//   }

//   let deviceId = localStorage.getItem(DEVICE_ID_KEY);

//   if (!deviceId) {
//     deviceId = uuidv4();
//     localStorage.setItem(DEVICE_ID_KEY, deviceId);

//     // Set a normal cookie so SSR can read it on next request
//     document.cookie = `${DEVICE_ID_KEY}=${deviceId}; path=/; max-age=${
//       60 * 60 * 24 * 365
//     }`;
//   }

//   return deviceId;
// }

// utils/deviceid.ts
import { cookies as nextCookies } from "next/headers";
import { v4 as uuidv4 } from "uuid";

const DEVICE_ID_COOKIE = "deviceId";

// Get or generate device ID (SSR or CSR)
export async function getDeviceId(): Promise<string> {
  if (typeof window !== "undefined") {
    // Client-side: localStorage
    let deviceId = localStorage.getItem(DEVICE_ID_COOKIE);
    if (!deviceId) {
      deviceId = uuidv4();
      localStorage.setItem(DEVICE_ID_COOKIE, deviceId);
    }
    return deviceId;
  } else {
    // Server-side: cookies()
    ("use server");
    const cookieStore = await nextCookies();
    let deviceId = cookieStore.get(DEVICE_ID_COOKIE)?.value;
    if (!deviceId) {
      deviceId = uuidv4();
      // Set cookie for future requests
      // Note: Server Components can't set headers directly. For API routes or route handlers, set cookie via response headers
    }
    return deviceId;
  }
}
