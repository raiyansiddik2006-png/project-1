import { Schema, model } from "mongoose";
const RefreshTokenSchema = new Schema<IRefreshToken>({
  userId: { type: Schema.Types.ObjectId, required: true, index: true },
  deviceId: String,
  jti: String,
  tokenHash: { type: String, required: true, index: true },
  expiresAt: Date,
  revokedAt: { type: Date, default: null },
  lastUaMismatchAt: Date,
  revokedBy: String,
  ip: String,
  userAgentHash: { type: String, required: true },
  userType: { type: String, enum: ["Buyer", "Seller", "Admin"] },
});
RefreshTokenSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });
RefreshTokenSchema.index({ tokenHash: 1, revokedAt: 1 });
RefreshTokenSchema.index({ userId: 1, deviceId: 1, revokedAt: 1 });
export const RefreshToken = model<IRefreshToken>(
  "RefreshToken",
  RefreshTokenSchema,
);
