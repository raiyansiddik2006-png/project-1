import { Document } from "mongoose";

declare global {
  interface IRefreshToken extends Document {
    userId: Types.ObjectId;
    deviceId: string;
    jti: string;
    tokenHash: string;
    expiresAt: Date;
    revokedAt?: Date;
    lastUaMismatchAt?: Date;
    revokedBy?:
      | "New Login"
      | "Logout"
      | "Rotate"
      | "Admin"
      | "SecurityBreach"
      | "Expired";
    userType: "Buyer" | "Seller" | "Admin";
    ip?: string;
    userAgentHash: string;
  }
}
export {};
