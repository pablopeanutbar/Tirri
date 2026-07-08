import Project from "../models/Project.js";
import Employee from "../models/Employee.js";
import Task from "../models/Task.js";

// @desc    Get all projects (HR: all, Employee: assigned only)
// @route   GET /api/projects
// @access  Protected
export const getProjects = async (req, res) => {
  try {
    const { companyId, role, email } = req.user;
    const filter = { companyId: companyId.toUpperCase() };

    if (role === "employee") {
      // Find employee profile to get their _id
      const employee = await Employee.findOne({
        email: email.toLowerCase(),
        companyId: companyId.toUpperCase(),
      });

      if (!employee) {
        return res.status(200).json({ success: true, count: 0, data: [] });
      }

      filter.assignedEmployees = employee._id;
    }

    const projects = await Project.find(filter);
    return res.status(200).json({ success: true, count: projects.length, data: projects });
  } catch (err) {
    console.error("Get projects error:", err);
    return res.status(500).json({ success: false, message: "Server error." });
  }
};

// @desc    Create a new project
// @route   POST /api/projects
// @access  Protected (HR only)
export const createProject = async (req, res) => {
  try {
    const { name, description, deadline, budget, assignedEmployees } = req.body;
    const companyId = req.user.companyId;

    if (!name || !description || !deadline || !budget) {
      return res.status(400).json({ success: false, message: "Missing required project fields." });
    }

    const project = await Project.create({
      name,
      description,
      deadline,
      budget,
      assignedEmployees: assignedEmployees || [],
      companyId: companyId.toUpperCase(),
      status: "Planning",
    });

    return res.status(201).json({ success: true, data: project });
  } catch (err) {
    console.error("Create project error:", err);
    return res.status(500).json({ success: false, message: "Server error." });
  }
};

// @desc    Update project details
// @route   PUT /api/projects/:id
// @access  Protected (HR only)
export const updateProject = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, status, deadline, budget, assignedEmployees } = req.body;
    const companyId = req.user.companyId;

    const project = await Project.findOne({ _id: id, companyId: companyId.toUpperCase() });

    if (!project) {
      return res.status(404).json({ success: false, message: "Project not found." });
    }

    if (name) project.name = name;
    if (description) project.description = description;
    if (status) project.status = status;
    if (deadline) project.deadline = deadline;
    if (budget) project.budget = budget;
    if (assignedEmployees) project.assignedEmployees = assignedEmployees;

    await project.save();
    return res.status(200).json({ success: true, data: project });
  } catch (err) {
    console.error("Update project error:", err);
    return res.status(500).json({ success: false, message: "Server error." });
  }
};

// @desc    Delete project and cascade delete tasks
// @route   DELETE /api/projects/:id
// @access  Protected (HR only)
export const deleteProject = async (req, res) => {
  try {
    const { id } = req.params;
    const companyId = req.user.companyId;

    const project = await Project.findOne({ _id: id, companyId: companyId.toUpperCase() });

    if (!project) {
      return res.status(404).json({ success: false, message: "Project not found." });
    }

    // 1. Delete Project
    await Project.deleteOne({ _id: id });

    // 2. Cascade delete all tasks under this project
    await Task.deleteMany({ projectId: id });

    return res.status(200).json({
      success: true,
      message: "Project and all associated tasks deleted successfully.",
    });
  } catch (err) {
    console.error("Delete project error:", err);
    return res.status(500).json({ success: false, message: "Server error." });
  }
};
