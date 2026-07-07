import { Router } from "express";
import { signup, login, registerEmployee, getMe } from "../controllers/authController.js";
import { protect, hrOnly } from "../middleware/authMiddleware.js";

const router = Router();

// Public routes
router.post("/signup", signup);
router.post("/login", login);

// Protected routes
router.get("/me", protect, getMe);
router.post("/register-employee", protect, hrOnly, registerEmployee);

export default router;