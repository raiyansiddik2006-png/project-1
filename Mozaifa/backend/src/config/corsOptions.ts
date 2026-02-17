import { CorsOptions } from "cors";

// Regex patterns
const devOriginRegex = /^http:\/\/localhost:\d{3,5}$/;
const prodOriginRegex = /^https?:\/\/([a-z0-9-]+\.)?mozaifa\.com$/i;

export const corsOptions: CorsOptions = {
  origin: (origin, callback) => {
    if (!origin) return callback(null, "*"); // allow Postman, curl

    if (devOriginRegex.test(origin) || prodOriginRegex.test(origin)) {
      callback(null, origin); // return actual origin
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: [
    "Content-Type",
    "Authorization",
    "x-platform",
    "x-device-id",
  ],
  preflightContinue: false,
  optionsSuccessStatus: 204,
};
