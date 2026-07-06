import { useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import { useData, useAuth } from "../../hooks";
import { FiPlus, FiSearch, FiEdit2, FiTrash2, FiX } from "react-icons/fi";
import { FaCopy, FaCheck } from "react-icons/fa";
import Button from "../../components/ui/Buttons/Button";
import Input from "../../components/ui/Input/Input";

function HREmployees() {
  const { employees, addEmployee, updateEmployee, deleteEmployee } = useData();
  const { registerEmployee, user } = useAuth();
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);

  // Credentials modal state
  const [showCredentials, setShowCredentials] = useState(false);
  const [newCredentials, setNewCredentials] = useState(null);
  const [copiedField, setCopiedField] = useState("");

  // Form states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [designation, setDesignation] = useState("");
  const [department, setDepartment] = useState("");
  const [status, setStatus] = useState("Active");
  const [formError, setFormError] = useState("");

  const handleOpenAddModal = () => {
    setEditingEmployee(null);
    setName("");
    setEmail("");
    setDesignation("");
    setDepartment("");
    setStatus("Active");
    setFormError("");
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (emp) => {
    setEditingEmployee(emp);
    setName(emp.name);
    setEmail(emp.email);
    setDesignation(emp.designation);
    setDepartment(emp.department);
    setStatus(emp.status || "Active");
    setFormError("");
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingEmployee(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError("");

    if (!name || !email || !designation || !department) {
      setFormError("Please fill in all required fields.");
      return;
    }

    if (editingEmployee) {
      updateEmployee(editingEmployee.id, {
        name,
        email,
        designation,
        department,
        status,
      });
      handleCloseModal();
    } else {
      // Check if email already exists
      const emailExists = employees.some(
        (emp) => emp.email.toLowerCase() === email.toLowerCase()
      );
      if (emailExists) {
        setFormError("An employee with this email already exists.");
        return;
      }

      // Register employee credentials (generates password)
      const credResult = registerEmployee(email, user.companyId);
      if (!credResult.success) {
        setFormError(credResult.message);
        return;
      }

      // Add employee to data context
      addEmployee({
        name,
        email,
        designation,
        department,
      });

      // Show credentials modal
      setNewCredentials({
        name,
        email,
        password: credResult.password,
        companyId: user.companyId,
      });

      handleCloseModal();
      setShowCredentials(true);
    }
  };

  const handleCopy = (text, field) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(""), 2000);
  };

  const handleCloseCredentials = () => {
    setShowCredentials(false);
    setNewCredentials(null);
  };

  const handleDelete = (id, empName) => {
    if (window.confirm(`Are you sure you want to delete ${empName}? This will also unassign them from projects and tasks.`)) {
      deleteEmployee(id);
    }
  };

  const filteredEmployees = employees.filter(
    (emp) =>
      emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.designation.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Top Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Employees</h1>
            <p className="mt-1 text-sm text-slate-500">
              Manage team members, roles, departments and their status.
            </p>
          </div>
          <Button onClick={handleOpenAddModal} className="cursor-pointer">
            <FiPlus className="mr-2" /> Add Employee
          </Button>
        </div>

        {/* Search and Filters Bar */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="relative flex-1 max-w-md">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
              <FiSearch />
            </span>
            <input
              type="text"
              placeholder="Search by name, email, role or department..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>
          <div className="text-sm font-medium text-slate-500 bg-slate-100 py-2 px-4 rounded-xl">
            Total Employees: {filteredEmployees.length}
          </div>
        </div>

        {/* Employees Table Card */}
        <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/75 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <th className="px-6 py-4">Employee</th>
                  <th className="px-6 py-4">Designation</th>
                  <th className="px-6 py-4">Department</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm text-slate-600">
                {filteredEmployees.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="px-6 py-10 text-center text-slate-400">
                      No employees found.
                    </td>
                  </tr>
                ) : (
                  filteredEmployees.map((emp) => {
                    const initials = emp.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .toUpperCase()
                      .slice(0, 2);

                    return (
                      <tr key={emp.id} className="hover:bg-slate-50/50 transition">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-50 font-semibold text-blue-600">
                              {initials}
                            </div>
                            <div>
                              <div className="font-semibold text-slate-900">{emp.name}</div>
                              <div className="text-xs text-slate-400">{emp.email}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-slate-700">{emp.designation}</td>
                        <td className="px-6 py-4 text-slate-700">{emp.department}</td>
                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${
                              emp.status === "Active"
                                ? "bg-emerald-50 text-emerald-700 border border-emerald-100"
                                : "bg-slate-50 text-slate-600 border border-slate-100"
                            }`}
                          >
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${
                                emp.status === "Active" ? "bg-emerald-600" : "bg-slate-400"
                              }`}
                            ></span>
                            {emp.status || "Active"}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => handleOpenEditModal(emp)}
                              className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition cursor-pointer"
                              title="Edit Employee"
                            >
                              <FiEdit2 size={16} />
                            </button>
                            <button
                              onClick={() => handleDelete(emp.id, emp.name)}
                              className="rounded-lg p-1.5 text-red-500 hover:bg-red-50 transition cursor-pointer"
                              title="Delete Employee"
                            >
                              <FiTrash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Add/Edit Employee Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4 animate-fade-in">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl border border-slate-100">
            <div className="flex items-center justify-between border-b pb-4">
              <h3 className="text-xl font-bold text-slate-900">
                {editingEmployee ? "Edit Employee" : "Add New Employee"}
              </h3>
              <button
                onClick={handleCloseModal}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-950 transition cursor-pointer"
              >
                <FiX size={20} />
              </button>
            </div>

            {formError && (
              <div className="mt-4 rounded-lg bg-red-50 p-3 text-xs text-red-600 border border-red-100">
                {formError}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-4 space-y-4">
              <Input
                label="Full Name *"
                type="text"
                placeholder="Enter full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />

              <Input
                label="Email Address *"
                type="email"
                placeholder="Enter email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={!!editingEmployee}
                required
              />

              <Input
                label="Designation / Job Title *"
                type="text"
                placeholder="e.g. Frontend Developer"
                value={designation}
                onChange={(e) => setDesignation(e.target.value)}
                required
              />

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Department *</label>
                <select
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 text-sm"
                  required
                >
                  <option value="">Select Department</option>
                  <option value="Engineering">Engineering</option>
                  <option value="Design">Design</option>
                  <option value="Marketing">Marketing</option>
                  <option value="Product">Product</option>
                  <option value="Quality Assurance">Quality Assurance</option>
                  <option value="Operations">Operations</option>
                  <option value="Human Resources">Human Resources</option>
                </select>
              </div>

              {editingEmployee && (
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Status</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 text-sm"
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
              )}

              <div className="mt-6 flex justify-end gap-3 border-t pt-4">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700 shadow-sm transition cursor-pointer"
                >
                  {editingEmployee ? "Save Changes" : "Create Account"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Employee Credentials Modal */}
      {showCredentials && newCredentials && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4">
          <div className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-xl border border-slate-100">

            <div className="text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50">
                <span className="text-2xl">🔑</span>
              </div>
              <h3 className="mt-4 text-xl font-bold text-slate-900">
                Employee Created!
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                Share these login credentials with <span className="font-semibold text-slate-700">{newCredentials.name}</span>
              </p>
            </div>

            <div className="mt-6 space-y-3">
              {/* Email */}
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
                <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Email</p>
                <div className="mt-1 flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-800">{newCredentials.email}</span>
                  <button
                    onClick={() => handleCopy(newCredentials.email, "email")}
                    className="rounded-md p-1.5 text-slate-400 hover:bg-slate-200 hover:text-slate-700 transition cursor-pointer"
                  >
                    {copiedField === "email" ? <FaCheck size={12} className="text-emerald-500" /> : <FaCopy size={12} />}
                  </button>
                </div>
              </div>

              {/* Password */}
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
                <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Password</p>
                <div className="mt-1 flex items-center justify-between">
                  <span className="text-sm font-bold text-blue-600 tracking-wide font-mono">{newCredentials.password}</span>
                  <button
                    onClick={() => handleCopy(newCredentials.password, "password")}
                    className="rounded-md p-1.5 text-slate-400 hover:bg-slate-200 hover:text-slate-700 transition cursor-pointer"
                  >
                    {copiedField === "password" ? <FaCheck size={12} className="text-emerald-500" /> : <FaCopy size={12} />}
                  </button>
                </div>
              </div>

              {/* Company ID */}
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
                <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Company ID</p>
                <div className="mt-1 flex items-center justify-between">
                  <span className="text-sm font-bold text-blue-600 tracking-wider">{newCredentials.companyId}</span>
                  <button
                    onClick={() => handleCopy(newCredentials.companyId, "companyId")}
                    className="rounded-md p-1.5 text-slate-400 hover:bg-slate-200 hover:text-slate-700 transition cursor-pointer"
                  >
                    {copiedField === "companyId" ? <FaCheck size={12} className="text-emerald-500" /> : <FaCopy size={12} />}
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-4 rounded-lg bg-amber-50 border border-amber-100 p-3">
              <p className="text-xs text-amber-700">
                ⚠️ Save these credentials now. The password cannot be recovered later.
              </p>
            </div>

            <button
              onClick={handleCloseCredentials}
              className="mt-6 w-full rounded-xl bg-blue-600 p-3 text-white font-medium hover:bg-blue-700 transition cursor-pointer"
            >
              Done
            </button>

          </div>
        </div>
      )}
    </DashboardLayout>
  );
}

export default HREmployees;
