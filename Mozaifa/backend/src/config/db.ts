import mongoose from "mongoose";
import { EnvConfig } from "./env";

export const connectDB = async (): Promise<void> => {
  try {
    await mongoose.connect(EnvConfig.DB_URL, { dbName: "ecom" });
    console.log("MongoDB Connected");
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};
