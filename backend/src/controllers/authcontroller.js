import jwt from "jsonwebtoken";
import Company from "../models/Company.js";
import EmployeeCred from "../models/EmployeeCred.js";

// ── Helper: generate JWT ──
const generateToken = (payload) => {
  return jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });
};

// ── Helper: generate random password (matches frontend logic) ──
function generatePassword() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789";
  const special = "@#$!";
  let pass = "";
  for (let i = 0; i < 7; i++) {
    pass += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  pass += special.charAt(Math.floor(Math.random() * special.length));
  return pass;
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// POST /api/auth/signup
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
export const signup = async (req, res) => {
  try {
    const { name, email, companyName, companyId, password } = req.body;

    // Validate required fields
    if (!name || !email || !companyName || !companyId || !password) {
      return res.status(400).json({ success: false, message: "All fields are required." });
    }

    // Check duplicate company ID
    const existingCompany = await Company.findOne({
      companyId: companyId.toUpperCase(),
    });
    if (existingCompany) {
      return res.status(409).json({
        success: false,
        message: "This Company ID is already taken. Choose a different one.",
      });
    }

    // Check duplicate email
    const existingEmail = await Company.findOne({
      email: email.toLowerCase(),
    });
    if (existingEmail) {
      return res.status(409).json({
        success: false,
        message: "An account with this email already exists.",
      });
    }

    // Create company + HR user
    const company = await Company.create({
      companyId: companyId.toUpperCase(),
      companyName,
      name,
      email: email.toLowerCase(),
      password, // hashed automatically by pre-save hook
    });

    // Build session payload
    const session = {
      id: company._id,
      email: company.email,
      name: company.name,
      role: company.role,
      designation: company.designation,
      companyId: company.companyId,
      companyName: company.companyName,
    };

    const token = generateToken(session);

    return res.status(201).json({
      success: true,
      token,
      user: session,
      companyId: company.companyId,
    });
  } catch (err) {
    console.error("Signup error:", err);
    return res.status(500).json({ success: false, message: "Server error." });
  }
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// POST /api/auth/login
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
export const login = async (req, res) => {
  try {
    const { email, password, companyId } = req.body;

    if (!email || !password || !companyId) {
      return res.status(400).json({ success: false, message: "All fields are required." });
    }

    // ── Try HR login first ──
    const hrMatch = await Company.findOne({
      email: email.toLowerCase(),
      companyId: companyId.toUpperCase(),
    });

    if (hrMatch) {
      const isPasswordCorrect = await hrMatch.comparePassword(password);
      if (isPasswordCorrect) {
        const session = {
          id: hrMatch._id,
          email: hrMatch.email,
          name: hrMatch.name,
          role: hrMatch.role,
          designation: hrMatch.designation,
          companyId: hrMatch.companyId,
          companyName: hrMatch.companyName,
        };
        const token = generateToken(session);
        return res.status(200).json({ success: true, token, user: session });
      }
    }

    // ── Try Employee login ──
    const empMatch = await EmployeeCred.findOne({
      email: email.toLowerCase(),
      companyId: companyId.toUpperCase(),
    });

    if (empMatch) {
      const isPasswordCorrect = await empMatch.comparePassword(password);
      if (isPasswordCorrect) {
        // Fetch company details for the session
        const company = await Company.findOne({
          companyId: empMatch.companyId,
        });

        const session = {
          id: empMatch._id,
          email: empMatch.email,
          name: email.split("@")[0], // basic fallback name
          role: "employee",
          designation: "Employee",
          companyId: empMatch.companyId,
          companyName: company?.companyName || "",
        };
        const token = generateToken(session);
        return res.status(200).json({ success: true, token, user: session });
      }
    }

    // ── No match ──
    return res.status(401).json({
      success: false,
      message: "Invalid email, password, or company ID.",
    });
  } catch (err) {
    console.error("Login error:", err);
    return res.status(500).json({ success: false, message: "Server error." });
  }
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// POST /api/auth/register-employee
// (Protected — HR only)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
export const registerEmployee = async (req, res) => {
  try {
    const { email } = req.body;
    const companyId = req.user.companyId; // from JWT

    if (!email) {
      return res.status(400).json({ success: false, message: "Employee email is required." });
    }

    // Check if already registered
    const exists = await EmployeeCred.findOne({
      email: email.toLowerCase(),
      companyId: companyId.toUpperCase(),
    });
    if (exists) {
      return res.status(409).json({
        success: false,
        message: "Employee credentials already exist.",
        password: null,
      });
    }

    // Generate & store credentials
    const plainPassword = generatePassword();

    await EmployeeCred.create({
      email: email.toLowerCase(),
      password: plainPassword, // hashed automatically by pre-save hook
      companyId: companyId.toUpperCase(),
    });

    // Return the plain password ONCE so HR can share it
    return res.status(201).json({
      success: true,
      password: plainPassword,
    });
  } catch (err) {
    console.error("Register employee error:", err);
    return res.status(500).json({ success: false, message: "Server error." });
  }
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// GET /api/auth/me
// (Protected — returns current user)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
export const getMe = async (req, res) => {
  return res.status(200).json({ success: true, user: req.user });
};