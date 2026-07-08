import { Router } from "express";
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} from "../controllers/taskController.js";
import { protect, hrOnly } from "../middleware/authmiddleware.js";

const router = Router();

// Protected endpoints
router.get("/", protect, getTasks);
router.post("/", protect, hrOnly, createTask);
router.put("/:id", protect, updateTask); // both HR and Employee can update tasks (with role-based checks inside controller)
router.delete("/:id", protect, hrOnly, deleteTask);

export default router;
