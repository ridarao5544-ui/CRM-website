
import jwt from "jsonwebtoken";
import User from "../models/auth.js";
import { error } from "../utils/response.js";

export const protect = async (req, res, next) => {
  try {
    const auth = req.headers.authorization;
    if (!auth?.startsWith("Bearer ")) return error(res, "Login required.", 401);

    const token   = auth.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user    = await User.findById(decoded.id).select("-password");

    if (!user || !user.isActive) return error(res, "User not found or deactivated.", 401);
    req.user = user;
    next();
  } catch (err) {
    if (err.name === "TokenExpiredError") return error(res, "Token expired. Please login again.", 401);
    return error(res, "Invalid token.", 401);
  }
};

export const adminOnly = (req, res, next) => {
  if (req.user?.role !== "ADMIN") return error(res, "Admin access required.", 403);
  next();
};
