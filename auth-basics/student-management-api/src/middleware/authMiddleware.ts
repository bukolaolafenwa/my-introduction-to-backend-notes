import type { RequestHandler } from "express";
import { verifyToken } from "../utils/tokenUtils.js";
import User from "../models/userModel.js";
import CustomError from "../utils/CustomError.js";

export const authenticate: RequestHandler = async (req, res, next) => {
    const header = req.headers.authorization;
    if (!header?.startsWith("Bearer ")) throw new CustomError("Login required", 401);
    let claims;
    try {
        claims = verifyToken(header.slice(7));
    } catch {
        throw new CustomError("Invalid or expired token", 401);
    }
    const user = await User.findById(claims.id);
    if (!user || user.sessionVersion !== claims.sessionVersion) {
        throw new CustomError("Session expired", 401);
    }
    req.user = { id: user._id.toString(), email: user.email, role: user.role };
    next();
};