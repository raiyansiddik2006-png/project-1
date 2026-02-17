import { Document } from "mongoose";
declare global {
  interface ISeller extends Document {
    name?: string;
    email: string;
    phone: string;
    password: string;
    parentSeller?: Types.ObjectId;
    userType: "Seller" | "SubSeller";
    comparePassword(candidatePassword: string): Promise<boolean>;
  }
}
export {};
