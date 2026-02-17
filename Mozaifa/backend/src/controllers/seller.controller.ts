import { EnvConfig } from "@/config/env";
import { RefreshToken } from "@/models/refreshToken.model";
import { Seller } from "@/models/seller.model";
import { Shop } from "@/models/shop.model";
import {
  addDays,
  generateRefreshToken,
  hashToken,
  signAccessToken,
} from "@/utils/jwt";
import { getUserAgentHash } from "@/utils/userAgent";
import { Request, Response } from "express";
import mongoose from "mongoose";
import { v4 as uuidv4 } from "uuid";
export class SellerController {
  static async createSeller(req: Request, res: Response) {
    const session = await mongoose.startSession();
    session.startTransaction();
    const { name, email, phone, password, storeName } = req.body;
    try {
      const exitSeller = await Seller.findOne({ email }).session(session);
      const exitPhone = await Seller.findOne({ phone }).session(session);
      if (exitSeller) {
        return res.status(400).json({
          success: false,
          message: "Seller already exists",
          code: "SELLER_ALREADY_EXISTS",
        });
      }
      if (exitPhone) {
        return res.status(400).json({
          success: false,
          message: "Phone already exists",
          code: "PHONE_ALREADY_EXISTS",
        });
      }

      const normalizedInput = storeName.en.replace(/\s+/g, "").toLowerCase();
      const existingStore = await Shop.findOne({
        $expr: {
          $eq: [
            {
              $toLower: {
                $replaceAll: {
                  input: "$storeName.en",
                  find: " ",
                  replacement: "",
                },
              },
            },
            normalizedInput,
          ],
        },
      }).session(session);
      if (existingStore) {
        return res.status(400).json({
          success: false,
          message: "Store already exists",
          code: "STORE_ALREADY_EXISTS",
        });
      }

      const [seller] = await Seller.create(
        [
          {
            email,
            name,
            phone,
            password,
          },
        ],
        { session },
      );

      const [shop] = await Shop.create(
        [
          {
            storeName: {
              en: storeName.en,
              bn: storeName.bn || storeName.en,
            },
            slug: normalizedInput,
            seller: seller._id,
          },
        ],
        { session },
      );

      await Seller.findByIdAndUpdate(
        seller._id,
        { store: shop._id },
        { session },
      );

      await session.commitTransaction();
      res.status(201).json({
        success: true,
        message: "Seller created successfully",
        code: "SELLER_CREATED_SUCCESSFULLY",
        data: { seller, shop },
      });
    } catch (error: any) {
      session.abortTransaction();
      console.log(error.message);
    } finally {
      session.endSession();
    }
  }
  static async Login(req: Request, res: Response) {
    const { identifier, password } = req.body;
    const deviceId = req.headers["x-device-id"] as string;
    if (!deviceId) {
      return res.status(400).json({
        success: false,
        message: "Device ID is required",
        code: "DEVICE_ID_REQUIRED",
      });
    }
    const uaHash = getUserAgentHash(req);
    const PlainRefreshToken = generateRefreshToken();
    const hashedDeviceId = hashToken(deviceId.toString());
    const hashedRefreshToken = hashToken(PlainRefreshToken);
    try {
      const account = await Seller.findOne({
        $or: [{ email: identifier }, { phone: identifier }],
      }).select("+password");

      if (!account || !(await account.comparePassword(password))) {
        return res.status(401).json({
          success: false,
          message: "Invalid credentials",
          code: "INVALID_CREDENTIALS",
        });
      }

      await RefreshToken.updateMany(
        {
          deviceId: hashedDeviceId,
          revokedAt: null,
        },
        {
          $set: {
            revokedAt: new Date(),
            revokedBy: "New Login",
          },
        },
      );

      await RefreshToken.create({
        jti: uuidv4(),
        tokenHash: hashedRefreshToken,
        userId: account._id,
        userType: "Seller",
        deviceId: hashedDeviceId,
        expiresAt: addDays(30),
        ip: req.ip,
        userAgentHash: uaHash,
      });

      const accessToken = signAccessToken(
        {
          userId: account._id,
          userType: "Seller",
          roles: [1],
        },
        EnvConfig.JWT_SECRET,
        "seller",
        "seller",
      );
      if (req.headers["x-platform"] !== "mobile") {
        res.cookie("accessToken", accessToken, {
          httpOnly: true,
          secure: EnvConfig.NODE_ENV === "production",
          sameSite: "strict",
          maxAge: 15 * 60 * 1000,
          path: "/",
        });
        res.cookie("refreshToken", PlainRefreshToken, {
          httpOnly: true,
          secure: EnvConfig.NODE_ENV === "production",
          sameSite: "strict",
          maxAge: 30 * 24 * 60 * 60 * 1000,
          path: "/",
        });
        return res.status(200).json({
          success: true,
          message: "Login Successful",
          code: "LOGIN_SUCCESSFUL",
        });
      }
      res.status(200).json({
        success: true,
        message: "Login successful",
        code: "LOGIN_SUCCESSFUL",
        accessToken,
        refreshToken: PlainRefreshToken,
      });
    } catch (error: any) {
      console.log(error.message);
    }
  }
  static async Logout(req: Request, res: Response) {
    try {
      const refreshToken =
        req.cookies.refreshToken || req.headers["x-refresh-token"];
      const userId = req.user?.userId;
      if (!refreshToken) {
        return res.status(400).json({
          success: false,
          message: "Refresh token required",
          code: "REFRESH_TOKEN_REQUIRED",
        });
      }

      const hashedToken = hashToken(refreshToken);
      const tokenDoc = await RefreshToken.findOne({
        tokenHash: hashedToken,
        userId,
        revokedAt: null,
      });

      if (!tokenDoc) {
        return res.status(404).json({
          success: false,
          message: "Session not found",
          code: "SESSION_NOT_FOUND",
        });
      }

      // Revoke this device session
      tokenDoc.revokedAt = new Date();
      tokenDoc.revokedBy = "Logout";
      await tokenDoc.save();

      // Clear cookies if web
      res.clearCookie("accessToken", { path: "/" });
      res.clearCookie("refreshToken", { path: "/" });

      return res.status(200).json({
        success: true,
        message: "Logged out successfully",
        code: "LOGOUT_SUCCESS",
      });
    } catch (error: any) {}
  }
  // static async RefreshToken(req: Request, res: Response) {
  //   try {
  //     const refreshToken =
  //       req.cookies.refreshToken || req.headers["x-refresh-token"];
  //     const deviceId = req.headers["x-device-id"] as string;
  //     if (!refreshToken || !deviceId) {
  //       return res.status(401).json({
  //         success: false,
  //         message: "Missing token",
  //         code: "MISSING_TOKEN",
  //       });
  //     }
  //     const hashedRefreshToken = hashToken(refreshToken);
  //     const hashedDeviceId = hashToken(deviceId);
  //     const uaHash = getUserAgentHash(req);
  //     const storedToken = await RefreshToken.findOne({
  //       deviceId: hashedDeviceId,
  //       tokenHash: hashedRefreshToken,
  //       revokedAt: null,
  //       expiresAt: { $gt: new Date() },
  //     });
  //     if (!storedToken) {
  //       const deviceTokes = await RefreshToken.find({
  //         deviceId: hashedDeviceId,
  //         revokedAt: null,
  //       });

  //       if (deviceTokes.length > 0) {
  //         await RefreshToken.updateMany(
  //           { deviceId: hashedDeviceId, revokedAt: null },
  //           { $set: { revokedAt: new Date(), revokedBy: "TokenReuse" } },
  //         );
  //       }
  //       // if (storedToken?.userId) {
  //       //   await RefreshToken.updateMany(
  //       //     {
  //       //       userId: storedToken.userId,
  //       //       deviceId: storedToken.deviceId,
  //       //       revokedAt: null,
  //       //     },
  //       //     { $set: { revokedAt: new Date(), revokedBy: "TokenReuse" } },
  //       //   );
  //       // }
  //       return res.status(401).json({
  //         success: false,
  //         message: "Refresh token reuse detected",
  //         code: "TOKEN_REUSE_DETECTED",
  //       });
  //     }

  //     if (storedToken.deviceId !== hashedDeviceId) {
  //       await RefreshToken.updateMany(
  //         {
  //           userId: storedToken.userId,
  //           deviceId: hashedDeviceId,
  //           revokedAt: null,
  //         },
  //         { $set: { revokedAt: new Date(), revokedBy: "DeviceMismatch" } },
  //       );

  //       return res.status(401).json({
  //         success: false,
  //         message: "Device mismatch detected",
  //         code: "DEVICE_MISMATCH",
  //       });
  //     }

  //     if (storedToken.expiresAt < new Date()) {
  //       await RefreshToken.updateOne(
  //         { _id: storedToken._id },
  //         { $set: { revokedAt: new Date(), revokedBy: "Expired" } },
  //       );

  //       return res.status(401).json({
  //         success: false,
  //         message: "Refresh token expired",
  //         code: "TOKEN_EXPIRED",
  //       });
  //     }

  //     const seller = await Seller.findById(storedToken.userId);
  //     if (storedToken.userAgentHash !== uaHash) {
  //       await RefreshToken.updateOne(
  //         { _id: storedToken._id },
  //         { $set: { lastUaMismatchAt: new Date() } },
  //       );
  //     }

  //     const newPlainRefreshToken = generateRefreshToken();
  //     const newHashedRefreshToken = hashToken(newPlainRefreshToken);
  //     // Revoke old
  //     await RefreshToken.updateOne(
  //       { _id: storedToken._id },
  //       { $set: { revokedAt: new Date(), revokedBy: "Rotated" } },
  //     );
  //     // Create new
  //     await RefreshToken.create({
  //       tokenHash: newHashedRefreshToken,
  //       userId: storedToken.userId,
  //       userType: "Seller",
  //       deviceId: hashedDeviceId,
  //       userAgentHash: uaHash,
  //       expiresAt: addDays(30),
  //       ip: req.ip,
  //       jti: uuidv4(),
  //     });
  //     const newAccessToken = signAccessToken(
  //       {
  //         userId: seller?._id,
  //         userType: "Seller",
  //         roles: [1],
  //       },
  //       EnvConfig.JWT_SECRET,
  //       "seller",
  //       "seller",
  //     );

  //     if (req.headers["x-platform"] !== "mobile") {
  //       res.cookie("accessToken", newAccessToken, {
  //         httpOnly: true,
  //         secure: EnvConfig.NODE_ENV === "production",
  //         sameSite: "strict",
  //         maxAge: 15 * 60 * 1000,
  //       });

  //       res.cookie("refreshToken", newPlainRefreshToken, {
  //         httpOnly: true,
  //         secure: EnvConfig.NODE_ENV === "production",
  //         sameSite: "strict",
  //         maxAge: 30 * 24 * 60 * 60 * 1000,
  //       });

  //       return res.status(200).json({
  //         success: true,
  //         message: "Token refreshed",
  //       });
  //     }
  //     return res.status(200).json({
  //       success: true,
  //       accessToken: newAccessToken,
  //       refreshToken: newPlainRefreshToken,
  //     });
  //     console.log("rotate");
  //   } catch (error: any) {
  //     console.log(error.message);
  //   }
  // }

  static async refreshToken(req: Request, res: Response) {
    try {
      const incomingRefreshToken =
        req.cookies?.refreshToken || req.headers["x-refresh-token"];

      const deviceId = req.headers["x-device-id"] as string;

      if (!incomingRefreshToken || !deviceId) {
        return res.status(401).json({
          success: false,
          message: "Missing token",
          code: "MISSING_TOKEN",
        });
      }

      const hashedRefreshToken = hashToken(incomingRefreshToken);
      const hashedDeviceId = hashToken(deviceId);
      const uaHash = getUserAgentHash(req);

      /**
       * STEP 1️⃣ — Find token first (no revoke yet)
       */
      const existingToken = await RefreshToken.findOne({
        tokenHash: hashedRefreshToken,
        deviceId: hashedDeviceId,
      });

      if (!existingToken) {
        // Token not found → invalid
        return res.status(401).json({
          success: false,
          message: "Invalid refresh token",
          code: "INVALID_REFRESH_TOKEN",
        });
      }

      /**
       * STEP 2️⃣ — Check expiration
       */
      if (existingToken.expiresAt < new Date()) {
        await RefreshToken.updateOne(
          { _id: existingToken._id },
          { $set: { revokedAt: new Date(), revokedBy: "Expired" } },
        );

        res.clearCookie("accessToken");
        res.clearCookie("refreshToken");

        return res.status(401).json({
          success: false,
          message: "Refresh token expired",
          code: "TOKEN_EXPIRED",
        });
      }

      /**
       * STEP 3️⃣ — If already revoked → possible reuse
       */
      if (existingToken.revokedAt) {
        // Revoke all active tokens for THIS DEVICE ONLY
        await RefreshToken.updateMany(
          {
            deviceId: hashedDeviceId,
            revokedAt: null,
          },
          {
            $set: {
              revokedAt: new Date(),
              revokedBy: "TokenReuseDetected",
            },
          },
        );

        res.clearCookie("accessToken");
        res.clearCookie("refreshToken");

        return res.status(401).json({
          success: false,
          message: "Refresh token reuse detected",
          code: "TOKEN_REUSE_DETECTED",
        });
      }

      /**
       * STEP 4️⃣ — ATOMIC ROTATION (revoke current token)
       */
      await RefreshToken.updateOne(
        { _id: existingToken._id, revokedAt: null },
        {
          $set: {
            revokedAt: new Date(),
            revokedBy: "Rotated",
          },
        },
      );

      /**
       * STEP 5️⃣ — Validate User
       */
      const seller = await Seller.findById(existingToken.userId);

      if (!seller) {
        res.clearCookie("accessToken");
        res.clearCookie("refreshToken");

        return res.status(401).json({
          success: false,
          message: "User not found",
          code: "USER_NOT_FOUND",
        });
      }

      /**
       * STEP 6️⃣ — UA mismatch tracking (optional security log)
       */
      if (existingToken.userAgentHash !== uaHash) {
        await RefreshToken.updateOne(
          { _id: existingToken._id },
          { $set: { lastUaMismatchAt: new Date() } },
        );
      }

      /**
       * STEP 7️⃣ — Issue new refresh token
       */
      const newPlainRefreshToken = generateRefreshToken();
      const newHashedRefreshToken = hashToken(newPlainRefreshToken);

      await RefreshToken.create({
        tokenHash: newHashedRefreshToken,
        userId: seller._id,
        userType: "Seller",
        deviceId: hashedDeviceId,
        userAgentHash: uaHash,
        expiresAt: addDays(30),
        ip: req.ip,
        jti: uuidv4(),
      });

      /**
       * STEP 8️⃣ — Issue new access token
       */
      const newAccessToken = signAccessToken(
        {
          userId: seller._id,
          userType: "Seller",
          roles: [1],
          jti: uuidv4(),
        },
        EnvConfig.JWT_SECRET,
        "seller",
        "seller",
      );

      /**
       * STEP 9️⃣ — WEB (HTTPOnly cookies)
       */
      if (req.headers["x-platform"] !== "mobile") {
        const cookieOptions = {
          httpOnly: true,
          secure: EnvConfig.NODE_ENV === "production",
          sameSite: "lax" as const,
          path: "/",
        };

        res.cookie("accessToken", newAccessToken, {
          ...cookieOptions,
          maxAge: 15 * 60 * 1000,
        });

        res.cookie("refreshToken", newPlainRefreshToken, {
          ...cookieOptions,
          maxAge: 30 * 24 * 60 * 60 * 1000,
        });

        return res.status(200).json({
          success: true,
          message: "Token refreshed",
        });
      }

      /**
       * 📱 MOBILE RESPONSE
       */
      return res.status(200).json({
        success: true,
        accessToken: newAccessToken,
        refreshToken: newPlainRefreshToken,
      });
    } catch (error) {
      console.error("Refresh Error:", error);

      res.clearCookie("accessToken");
      res.clearCookie("refreshToken");

      return res.status(500).json({
        success: false,
        message: "Internal server error",
        code: "INTERNAL_SERVER_ERROR",
      });
    }
  }

  static async DeleteSeller(req: Request, res: Response) {
    const id = req.params.id;
    try {
      const seller = await Seller.findByIdAndDelete(id);
      await Shop.findOneAndDelete({ seller: id });
      res.status(200).json({
        success: true,
        message: "Seller deleted successfully",
        code: "SELLER_DELETED_SUCCESSFULLY",
        data: seller,
      });
    } catch (error: any) {
      console.log(error.message);
    }
  }

  static async Profile(req: Request, res: Response) {
    try {
      const seller = await Seller.findById(req.user?.userId).select(
        "-password",
      );
      const shop = await Shop.findOne({ seller: req.user?.userId });
      res.status(200).json({
        success: true,
        message: "Profile fetched successfully",
        code: "PROFILE_FETCHED_SUCCESSFULLY",
        data: { seller, shop },
      });
    } catch (error: any) {
      console.log(error.message);
    }
  }
}
