export const EnvConfig = {
  PORT: process.env.PORT || 4000,
  DB_URL: process.env.DB_URL || "",
  REDIS_URL: process.env.REDIS_URL || "",
  JWT_SECRET: process.env.JWT_SECRET || "",
  NODE_ENV: process.env.NODE_ENV || "development",
};
