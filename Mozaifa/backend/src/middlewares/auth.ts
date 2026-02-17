import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { EnvConfig } from "@/config/env";

// Define your roles
export type Role = "Buyer" | "Seller" | "Admin";

// JWT payload interface
export interface JwtPayload {
  userId: string;
  userType: Role;
  email?: string;
  roles?: number[];
}

// Extend Express Request to include user
declare global {
  namespace Express {
    interface Request {
      user?: JwtPayload;
    }
  }
}

// Role-based auth middleware
// export const authRole = (...allowedRoles: Role[]) => {
//   return (req: Request, res: Response, next: NextFunction) => {
//     try {
//       // Try to get token from cookie first (web)
//       let token = req.cookies?.accessToken as string;

//       // If no cookie, fallback to Authorization header (mobile)
//       if (!token) {
//         const authHeader = req.headers.authorization;
//         if (!authHeader)
//           return res.status(401).json({
//             message: "Unauthorized",
//             success: false,
//             code: "unauthorized_token",
//           });

//         token = authHeader.split(" ")[1];
//         if (!token)
//           return res.status(401).json({
//             message: "Unauthorized",
//             success: false,
//             code: "unauthorized_token",
//           });
//       }

//       // Verify token
//       const decoded = jwt.verify(token, Env.JWT_SECRET) as JwtPayload;

//       //   Check role
//       if (!allowedRoles.includes(decoded.userType)) {
//         return res.status(403).json({
//           message: "Forbidden: insufficient role",
//           success: false,
//           code: "forbidden_token_role",
//         });
//       }

//       // Attach decoded token to request
//       console.log(decoded.userType);
//       req.user = decoded;

//       next();
//     } catch (err: any) {
//       console.error("Auth error:", err);
//       return res.status(401).json({
//         message: "Invalid or expired token",
//         success: false,
//         code: "invalid_token",
//       });
//     }
//   };
// };

export const authRole = (...allowedRoles: Role[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      // Get token from cookie or Authorization header
      let token = req.cookies?.accessToken as string;

      if (!token) {
        const authHeader = req.headers.authorization;
        if (!authHeader)
          return res.status(401).json({
            message: "Unauthorized: no token provided",
            success: false,
            code: "UNAUTHORIZED_TOKEN",
          });

        token = authHeader.split(" ")[1];
        if (!token)
          return res.status(401).json({
            message: "Unauthorized: no token provided",
            success: false,
            code: "UNAUTHORIZED_TOKEN",
          });
      }

      // Verify token
      const decoded = jwt.verify(token, EnvConfig.JWT_SECRET) as JwtPayload;

      // Check role
      if (!allowedRoles.includes(decoded.userType)) {
        return res.status(403).json({
          message: "Forbidden: insufficient role",
          success: false,
          code: "FORBIDDEN_TOKEN_ROLE",
        });
      }

      // Attach decoded token to request
      req.user = decoded;
      next();
    } catch (err: any) {
      console.error("Auth error:", err.message);

      // Detect expired token
      if (err.name === "TokenExpiredError") {
        return res.status(401).json({
          message: "Access token expired",
          success: false,
          code: "TOKEN_EXPIRED", // frontend should refresh token on this code
        });
      }
      return res.status(401).json({
        message: "Invalid token",
        success: false,
        code: "INVALID_TOKEN",
      });
    }
  };
};
