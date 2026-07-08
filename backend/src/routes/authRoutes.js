import { Router } from "express";
import { signup, login, registerEmployee, getMe } from "../controllers/authcontroller.js";
import { protect, hrOnly } from "../middleware/authmiddleware.js";

const router = Router();

// Public routes
router.post("/signup", signup);
router.post("/login", login);

// Protected routes
router.get("/me", protect, getMe);
router.post("/register-employee", protect, hrOnly, registerEmployee);

export default router;