import { Router } from "express";
import {
  getEmployees,
  createEmployee,
  updateEmployee,
  deleteEmployee,
} from "../controllers/employeeController.js";
import { protect, hrOnly } from "../middleware/authMiddleware.js";

const router = Router();

// Protected endpoints (All roles can view, HR only can write/edit/delete)
router.get("/", protect, getEmployees);
router.post("/", protect, hrOnly, createEmployee);
router.put("/:id", protect, hrOnly, updateEmployee);
router.delete("/:id", protect, hrOnly, deleteEmployee);

export default router;
