import jwt from "jsonwebtoken";
import Company from "../models/Company.js";

// ── Protect route — verifies JWT from Authorization header ──
export const protect = async (req, res, next) => {
  let token;

  // Check for Bearer token in Authorization header
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) {
    return res.status(401).json({ success: false, message: "Not authorized, no token" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    // Attach decoded payload to request
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ success: false, message: "Not authorized, token invalid" });
  }
};

// ── HR-only gate — use AFTER protect ──
export const hrOnly = (req, res, next) => {
  if (req.user && req.user.role === "hr") {
    return next();
  }
  return res.status(403).json({ success: false, message: "Access denied. HR only." });
};