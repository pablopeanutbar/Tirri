import { Router } from "express";
import {
  getProjects,
  createProject,
  updateProject,
  deleteProject,
} from "../controllers/projectController.js";
import { protect, hrOnly } from "../middleware/authMiddleware.js";

const router = Router();

// Protected endpoints (All roles can view, HR only can write/edit/delete)
router.get("/", protect, getProjects);
router.post("/", protect, hrOnly, createProject);
router.put("/:id", protect, hrOnly, updateProject);
router.delete("/:id", protect, hrOnly, deleteProject);

export default router;
