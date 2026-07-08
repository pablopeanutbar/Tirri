import Employee from "../models/Employee.js";
import EmployeeCred from "../models/EmployeeCred.js";
import Project from "../models/Project.js";
import Task from "../models/Task.js";

// @desc    Get all employees in company
// @route   GET /api/employees
// @access  Protected
export const getEmployees = async (req, res) => {
  try {
    const companyId = req.user.companyId;
    const employees = await Employee.find({ companyId: companyId.toUpperCase() });
    return res.status(200).json({ success: true, count: employees.length, data: employees });
  } catch (err) {
    console.error("Get employees error:", err);
    return res.status(500).json({ success: false, message: "Server error." });
  }
};

// @desc    Create new employee profile
// @route   POST /api/employees
// @access  Protected (HR only)
export const createEmployee = async (req, res) => {
  try {
    const { name, email, designation, department } = req.body;
    const companyId = req.user.companyId;

    if (!name || !email || !designation || !department) {
      return res.status(400).json({ success: false, message: "All fields are required." });
    }

    // Check if employee profile already exists in this company
    const existingEmployee = await Employee.findOne({
      email: email.toLowerCase(),
      companyId: companyId.toUpperCase(),
    });

    if (existingEmployee) {
      return res.status(409).json({ success: false, message: "Employee profile already exists." });
    }

    const employee = await Employee.create({
      name,
      email: email.toLowerCase(),
      designation,
      department,
      companyId: companyId.toUpperCase(),
      status: "Active",
    });

    return res.status(201).json({ success: true, data: employee });
  } catch (err) {
    console.error("Create employee error:", err);
    return res.status(500).json({ success: false, message: "Server error." });
  }
};

// @desc    Update employee profile
// @route   PUT /api/employees/:id
// @access  Protected (HR only)
export const updateEmployee = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, designation, department, status } = req.body;
    const companyId = req.user.companyId;

    const employee = await Employee.findOne({ _id: id, companyId: companyId.toUpperCase() });

    if (!employee) {
      return res.status(404).json({ success: false, message: "Employee not found." });
    }

    // Update fields
    if (name) employee.name = name;
    if (designation) employee.designation = designation;
    if (department) employee.department = department;
    if (status) employee.status = status;

    // Note: email update isn't generally allowed as email links credentials,
    // but if provided we can update if not duplicated.
    if (email && email.toLowerCase() !== employee.email) {
      const emailExists = await Employee.findOne({
        email: email.toLowerCase(),
        companyId: companyId.toUpperCase(),
      });
      if (emailExists) {
        return res.status(409).json({ success: false, message: "Email already in use." });
      }
      employee.email = email.toLowerCase();
    }

    await employee.save();
    return res.status(200).json({ success: true, data: employee });
  } catch (err) {
    console.error("Update employee error:", err);
    return res.status(500).json({ success: false, message: "Server error." });
  }
};

// @desc    Delete employee profile and credentials, unassign from projects/tasks
// @route   DELETE /api/employees/:id
// @access  Protected (HR only)
export const deleteEmployee = async (req, res) => {
  try {
    const { id } = req.params;
    const companyId = req.user.companyId;

    const employee = await Employee.findOne({ _id: id, companyId: companyId.toUpperCase() });

    if (!employee) {
      return res.status(404).json({ success: false, message: "Employee not found." });
    }

    const employeeEmail = employee.email;

    // 1. Delete Employee Profile
    await Employee.deleteOne({ _id: id });

    // 2. Delete Credentials
    await EmployeeCred.deleteOne({
      email: employeeEmail,
      companyId: companyId.toUpperCase(),
    });

    // 3. Pull from Project assignments
    await Project.updateMany(
      { companyId: companyId.toUpperCase() },
      { $pull: { assignedEmployees: id } }
    );

    // 4. Unassign from Tasks
    await Task.updateMany(
      { companyId: companyId.toUpperCase(), assignedTo: id },
      { $unset: { assignedTo: "" } }
    );

    return res.status(200).json({
      success: true,
      message: "Employee profile and credentials deleted successfully, unassigned from all items.",
    });
  } catch (err) {
    console.error("Delete employee error:", err);
    return res.status(500).json({ success: false, message: "Server error." });
  }
};
