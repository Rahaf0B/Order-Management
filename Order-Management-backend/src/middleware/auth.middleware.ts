import { Response, NextFunction } from "express";
import { JwtUtil } from "../utils/jwt.util";
import { AuthRequest } from "../interfaces/jwt.interface";

// Middleware to protect routes by requiring a valid JWT token.
// It reads the token from cookies, verifies it, and attaches the decoded user
// payload to `req.user`. If the token is missing, invalid, or expired, it
// responds with a 401 Unauthorized status.
export const authMiddleware = (
    req: AuthRequest,
    res: Response,
    next: NextFunction
) => {
   
    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({ message: "Unauthorized" });
    }

    try {
        req.user = JwtUtil.verifyToken(token);
        next();
    } catch (err) {
        // If verification fails (token invalid/expired), block access.
        return res.status(401).json({ message: "Invalid or expired token" });
    }
};