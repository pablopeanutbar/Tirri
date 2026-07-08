import { useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import { useData, useAuth } from "../../hooks";
import { FiPlus, FiSearch, FiEdit2, FiTrash2, FiX } from "react-icons/fi";
import { FaCopy, FaCheck } from "react-icons/fa";
import Button from "../../components/ui/Buttons/Button";
import Input from "../../components/ui/Input/Input";
import StatusBadge from "../../components/ui/StatusBadge";
import Select from "../../components/ui/Select/Select";
import { motion } from "framer-motion";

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

  // Animation stagger configurations
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.3,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError("");

    if (!name || !email || !designation || !department) {
      setFormError("Please fill in all required fields.");
      return;
    }

    if (editingEmployee) {
      const res = await updateEmployee(editingEmployee.id, {
        name,
        email,
        designation,
        department,
        status,
      });
      if (res && !res.success) {
        setFormError(res.message);
        return;
      }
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
      const credResult = await registerEmployee(email);
      if (!credResult.success) {
        setFormError(credResult.message);
        return;
      }

      // Add employee to data context
      const profileResult = await addEmployee({
        name,
        email,
        designation,
        department,
      });

      if (!profileResult.success) {
        setFormError(profileResult.message);
        return;
      }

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

  const handleDelete = async (id, empName) => {
    if (window.confirm(`Are you sure you want to delete ${empName}? This will also unassign them from projects and tasks.`)) {
      const res = await deleteEmployee(id);
      if (res && !res.success) {
        alert(res.message);
      }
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
      <motion.div
        className="space-y-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Top Header */}
        <motion.div variants={itemVariants} className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-white mt-1">Employees</h1>
            <p className="text-xs text-zinc-400 mt-1">
              Manage team members, roles, departments and their status.
            </p>
          </div>
          <Button onClick={handleOpenAddModal} className="cursor-pointer">
            <FiPlus className="mr-2" /> Add Employee
          </Button>
        </motion.div>

        {/* Search and Filters Bar */}
        <motion.div variants={itemVariants} className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="relative flex-1 max-w-md">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-zinc-500">
              <FiSearch />
            </span>
            <input
              type="text"
              placeholder="Search by name, email, role or department..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-xl border border-[#27272A] bg-[#18181B] py-2.5 pl-10 pr-4 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-zinc-400"
            />
          </div>
          <div
            className="text-xs font-semibold tracking-wide font-mono px-4 py-2.5 rounded-xl border"
            style={{ color: "#A1A1AA", background: "#18181B", borderColor: "#27272A" }}
          >
            TOTAL EMPLOYEES: {filteredEmployees.length}
          </div>
        </motion.div>

        {/* Employees Table Card */}
        <motion.div
          variants={itemVariants}
          className="overflow-hidden rounded-2xl border"
          style={{ background: "#18181B", borderColor: "#27272A" }}
        >
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr
                  className="text-xs font-semibold uppercase tracking-wider border-b font-mono"
                  style={{
                    backgroundColor: "#0A0A0C",
                    borderColor: "#27272A",
                    color: "#71717A",
                  }}
                >
                  <th className="px-6 py-4">Employee</th>
                  <th className="px-6 py-4">Designation</th>
                  <th className="px-6 py-4">Department</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#27272A]/50 text-sm text-zinc-300">
                {filteredEmployees.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="px-6 py-12 text-center text-zinc-500 italic">
                      No employee nodes currently initialized.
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
                      <tr
                        key={emp.id}
                        className="transition-colors duration-150 hover:bg-[#0A0A0C]/50"
                      >
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div
                              className="flex h-9 w-9 shrink-0 items-center justify-center rounded font-semibold text-xs border"
                              style={{
                                background: "#0A0A0C",
                                borderColor: "#27272A",
                                color: "#FFFFFF",
                              }}
                            >
                              {initials}
                            </div>
                            <div>
                              <div className="font-semibold text-white text-xs">{emp.name}</div>
                              <div className="text-[10px] text-zinc-500 mt-0.5">{emp.email}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-zinc-300 text-xs">{emp.designation}</td>
                        <td className="px-6 py-4 text-zinc-300 text-xs">{emp.department}</td>
                        <td className="px-6 py-4">
                          <StatusBadge type="status" value={emp.status || "Active"} />
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              onClick={() => handleOpenEditModal(emp)}
                              className="rounded p-1.5 text-zinc-400 hover:bg-[#0A0A0C] hover:text-white border border-transparent hover:border-[#27272A] transition cursor-pointer"
                              title="Edit Employee"
                            >
                              <FiEdit2 size={13} />
                            </button>
                            <button
                              onClick={() => handleDelete(emp.id, emp.name)}
                              className="rounded p-1.5 text-red-400 hover:bg-red-500/5 border border-transparent hover:border-red-500/10 transition cursor-pointer"
                              title="Delete Employee"
                            >
                              <FiTrash2 size={13} />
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
        </motion.div>
      </motion.div>

      {/* Add/Edit Employee Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
          <div
            className="w-full max-w-md rounded-2xl p-6 shadow-2xl border"
            style={{ background: "#18181B", borderColor: "#27272A" }}
          >
            <div className="flex items-center justify-between pb-4" style={{ borderBottom: "1px solid #27272A" }}>
              <h3 className="text-lg font-bold text-white">
                {editingEmployee ? "Edit Employee Node" : "Initialize New Employee"}
              </h3>
              <button
                onClick={handleCloseModal}
                className="rounded p-1.5 text-zinc-400 hover:bg-[#0A0A0C] hover:text-white border border-transparent hover:border-[#27272A] transition cursor-pointer"
              >
                <FiX size={18} />
              </button>
            </div>

            {formError && (
              <div
                className="mt-4 rounded p-3 text-xs border"
                style={{ color: "#ef4444", background: "rgba(239, 68, 68, 0.05)", borderColor: "rgba(239, 68, 68, 0.2)" }}
              >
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

              {/* Department Custom Dropdown */}
              <Select
                label="DEPARTMENT *"
                value={department}
                onChange={setDepartment}
                options={[
                  { value: "Engineering", label: "Engineering" },
                  { value: "Design", label: "Design" },
                  { value: "Marketing", label: "Marketing" },
                  { value: "Product", label: "Product" },
                  { value: "Quality Assurance", label: "Quality Assurance" },
                  { value: "Operations", label: "Operations" },
                  { value: "Human Resources", label: "Human Resources" },
                ]}
                placeholder="Select Department"
              />

              {/* Status Custom Dropdown */}
              {editingEmployee && (
                <Select
                  label="STATUS"
                  value={status}
                  onChange={setStatus}
                  options={[
                    { value: "Active", label: "Active" },
                    { value: "Inactive", label: "Inactive" },
                  ]}
                />
              )}

              <div className="mt-6 flex justify-end gap-3 pt-4" style={{ borderTop: "1px solid #27272A" }}>
                <Button variant="outline" onClick={handleCloseModal}>
                  Cancel
                </Button>
                <Button type="submit">
                  {editingEmployee ? "Save Changes" : "Create Account"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Employee Credentials Modal */}
      {showCredentials && newCredentials && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
          <div
            className="w-full max-w-sm rounded-2xl p-8 text-center border"
            style={{ background: "#18181B", borderColor: "#27272A" }}
          >
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 mb-4">
              <span className="text-xl">🔑</span>
            </div>
            <h3 className="text-lg font-bold text-white mb-2">
              Node Credentials Created
            </h3>
            <p className="text-xs leading-relaxed mb-6" style={{ color: "#A1A1AA" }}>
              Share these core login credentials with <span className="font-semibold text-white">{newCredentials.name}</span> to allow login synchronization.
            </p>

            <div className="space-y-3">
              {/* Email */}
              <div className="p-3 border rounded-xl bg-[#0A0A0C]" style={{ borderColor: "#27272A" }}>
                <p className="font-mono-label mb-1" style={{ color: "#71717A", fontSize: "9px" }}>EMAIL</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-white">{newCredentials.email}</span>
                  <button
                    onClick={() => handleCopy(newCredentials.email, "email")}
                    className="rounded p-1.5 text-zinc-400 hover:bg-[#18181B] hover:text-white transition cursor-pointer"
                  >
                    {copiedField === "email" ? <FaCheck size={12} className="text-emerald-450 text-emerald-400" /> : <FaCopy size={12} />}
                  </button>
                </div>
              </div>

              {/* Password */}
              <div className="p-3 border rounded-xl bg-[#0A0A0C]" style={{ borderColor: "#27272A" }}>
                <p className="font-mono-label mb-1" style={{ color: "#71717A", fontSize: "9px" }}>PASSWORD</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white tracking-wide font-mono">{newCredentials.password}</span>
                  <button
                    onClick={() => handleCopy(newCredentials.password, "password")}
                    className="rounded p-1.5 text-zinc-400 hover:bg-[#18181B] hover:text-white transition cursor-pointer"
                  >
                    {copiedField === "password" ? <FaCheck size={12} className="text-emerald-450 text-emerald-400" /> : <FaCopy size={12} />}
                  </button>
                </div>
              </div>

              {/* Company ID */}
              <div className="p-3 border rounded-xl bg-[#0A0A0C]" style={{ borderColor: "#27272A" }}>
                <p className="font-mono-label mb-1" style={{ color: "#71717A", fontSize: "9px" }}>WORKSPACE KEY</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white tracking-wider font-mono">{newCredentials.companyId}</span>
                  <button
                    onClick={() => handleCopy(newCredentials.companyId, "companyId")}
                    className="rounded p-1.5 text-zinc-400 hover:bg-[#18181B] hover:text-white transition cursor-pointer"
                  >
                    {copiedField === "companyId" ? <FaCheck size={12} className="text-emerald-450 text-emerald-400" /> : <FaCopy size={12} />}
                  </button>
                </div>
              </div>
            </div>

            <div
              className="mt-5 p-3 border rounded text-left"
              style={{ color: "#eab308", background: "rgba(234, 179, 8, 0.05)", borderColor: "rgba(234, 179, 8, 0.2)" }}
            >
              <p className="text-[10px] leading-relaxed">
                ⚠️ Save credentials now. Password vector is only generated once.
              </p>
            </div>

            <Button onClick={handleCloseCredentials} className="w-full mt-6">
              Done
            </Button>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}

export default HREmployees;
