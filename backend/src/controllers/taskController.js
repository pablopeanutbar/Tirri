import Task from "../models/Task.js";
import Employee from "../models/Employee.js";

// @desc    Get all tasks (HR: all, Employee: assigned only)
// @route   GET /api/tasks
// @access  Protected
export const getTasks = async (req, res) => {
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

      filter.assignedTo = employee._id;
    }

    const tasks = await Task.find(filter);
    return res.status(200).json({ success: true, count: tasks.length, data: tasks });
  } catch (err) {
    console.error("Get tasks error:", err);
    return res.status(500).json({ success: false, message: "Server error." });
  }
};

// @desc    Create a new task
// @route   POST /api/tasks
// @access  Protected (HR only)
export const createTask = async (req, res) => {
  try {
    const { projectId, title, description, assignedTo, deadline, priority } = req.body;
    const companyId = req.user.companyId;

    if (!projectId || !title || !description || !deadline) {
      return res.status(400).json({ success: false, message: "Missing required task fields." });
    }

    const task = await Task.create({
      projectId,
      title,
      description,
      assignedTo: assignedTo || null,
      deadline,
      priority: priority || "Medium",
      companyId: companyId.toUpperCase(),
      status: "Pending",
    });

    return res.status(201).json({ success: true, data: task });
  } catch (err) {
    console.error("Create task error:", err);
    return res.status(500).json({ success: false, message: "Server error." });
  }
};

// @desc    Update task details (HR: any field, Employee: status only)
// @route   PUT /api/tasks/:id
// @access  Protected
export const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { companyId, role } = req.user;
    const { projectId, title, description, assignedTo, deadline, priority, status } = req.body;

    const task = await Task.findOne({ _id: id, companyId: companyId.toUpperCase() });

    if (!task) {
      return res.status(404).json({ success: false, message: "Task not found." });
    }

    if (role === "hr") {
      // HR can update everything
      if (projectId) task.projectId = projectId;
      if (title) task.title = title;
      if (description) task.description = description;
      if (assignedTo !== undefined) task.assignedTo = assignedTo || null;
      if (deadline) task.deadline = deadline;
      if (priority) task.priority = priority;
      if (status) task.status = status;
    } else {
      // Employee can only update status
      if (status) {
        task.status = status;
      } else {
        return res.status(403).json({
          success: false,
          message: "Employees are only permitted to update task status.",
        });
      }
    }

    await task.save();
    return res.status(200).json({ success: true, data: task });
  } catch (err) {
    console.error("Update task error:", err);
    return res.status(500).json({ success: false, message: "Server error." });
  }
};

// @desc    Delete a task
// @route   DELETE /api/tasks/:id
// @access  Protected (HR only)
export const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    const companyId = req.user.companyId;

    const task = await Task.findOne({ _id: id, companyId: companyId.toUpperCase() });

    if (!task) {
      return res.status(404).json({ success: false, message: "Task not found." });
    }

    await Task.deleteOne({ _id: id });
    return res.status(200).json({ success: true, message: "Task deleted successfully." });
  } catch (err) {
    console.error("Delete task error:", err);
    return res.status(500).json({ success: false, message: "Server error." });
  }
};
