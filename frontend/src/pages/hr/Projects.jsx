import { useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import { useData } from "../../hooks";
import { FiPlus, FiSearch, FiX, FiUsers } from "react-icons/fi";
import Button from "../../components/ui/Buttons/Button";
import Input from "../../components/ui/Input/Input";
import ProjectCard from "../../components/ui/ProjectCard";
import Select from "../../components/ui/Select/Select";
import { motion } from "framer-motion";

function HRProjects() {
  const { projects, employees, addProject, updateProject, deleteProject } = useData();
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);

  // Form states
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("Planning");
  const [deadline, setDeadline] = useState("");
  const [budget, setBudget] = useState("");
  const [assignedEmployees, setAssignedEmployees] = useState([]);
  const [formError, setFormError] = useState("");

  // Stagger configurations (snappy transitions for active workspace feel)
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
    setEditingProject(null);
    setName("");
    setDescription("");
    setStatus("Planning");
    setDeadline("");
    setBudget("");
    setAssignedEmployees([]);
    setFormError("");
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (proj) => {
    setEditingProject(proj);
    setName(proj.name);
    setDescription(proj.description);
    setStatus(proj.status);
    setDeadline(proj.deadline);
    setBudget(proj.budget);
    setAssignedEmployees(proj.assignedEmployees || []);
    setFormError("");
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingProject(null);
  };

  const handleEmployeeToggle = (empId) => {
    if (assignedEmployees.includes(empId)) {
      setAssignedEmployees(assignedEmployees.filter((id) => id !== empId));
    } else {
      setAssignedEmployees([...assignedEmployees, empId]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError("");

    if (!name || !description || !deadline) {
      setFormError("Please fill in all required fields.");
      return;
    }

    const projectData = {
      name,
      description,
      status,
      deadline,
      budget: budget || "0",
      assignedEmployees,
    };

    let res;
    if (editingProject) {
      res = await updateProject(editingProject.id, projectData);
    } else {
      res = await addProject(projectData);
    }

    if (res && !res.success) {
      setFormError(res.message);
    } else {
      handleCloseModal();
    }
  };

  const handleDelete = async (id, projName) => {
    if (window.confirm(`Are you sure you want to delete project "${projName}"? This will also delete all associated tasks.`)) {
      const res = await deleteProject(id);
      if (res && !res.success) {
        alert(res.message);
      }
    }
  };

  const filteredProjects = projects.filter(
    (proj) =>
      proj.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      proj.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <DashboardLayout>
      <motion.div
        className="space-y-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Header */}
        <motion.div variants={itemVariants} className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-white mt-1">Projects</h1>
            <p className="text-xs text-zinc-400 mt-1">
              Create and manage projects, assign team members, and set budgets.
            </p>
          </div>
          <Button onClick={handleOpenAddModal} className="cursor-pointer">
            <FiPlus className="mr-2" /> Add Project
          </Button>
        </motion.div>

        {/* Filters */}
        <motion.div variants={itemVariants} className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="relative flex-1 max-w-md">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-zinc-500">
              <FiSearch />
            </span>
            <input
              type="text"
              placeholder="Search projects..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-xl border border-[#27272A] bg-[#18181B] py-2.5 pl-10 pr-4 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-zinc-400"
            />
          </div>
          <div
            className="text-xs font-semibold tracking-wide font-mono px-4 py-2.5 rounded-xl border"
            style={{ color: "#A1A1AA", background: "#18181B", borderColor: "#27272A" }}
          >
            PROJECTS: {filteredProjects.length}
          </div>
        </motion.div>

        {/* Projects Grid */}
        <motion.div variants={itemVariants} className="grid gap-6 md:grid-cols-2">
          {filteredProjects.length === 0 ? (
            <div
              className="col-span-full p-12 text-center border-dashed border-2 rounded-2xl"
              style={{ background: "rgba(24, 24, 27, 0.4)", borderColor: "#27272A", color: "#71717A" }}
            >
              No project vectors found. Create a new one to initialize timeline.
            </div>
          ) : (
            filteredProjects.map((proj) => {
              // Find matching employee details
              const assignedMembers = employees.filter((emp) =>
                proj.assignedEmployees.includes(emp.id)
              );

              return (
                <ProjectCard
                  key={proj.id}
                  project={proj}
                  assignedMembers={assignedMembers}
                  onEdit={() => handleOpenEditModal(proj)}
                  onDelete={() => handleDelete(proj.id, proj.name)}
                />
              );
            })
          )}
        </motion.div>
      </motion.div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
          <div
            className="w-full max-w-lg rounded-2xl p-6 shadow-2xl border max-h-[90vh] overflow-y-auto"
            style={{ background: "#18181B", borderColor: "#27272A" }}
          >
            <div className="flex items-center justify-between pb-4" style={{ borderBottom: "1px solid #27272A" }}>
              <h3 className="text-lg font-bold text-white">
                {editingProject ? "Edit Project Details" : "Initialize New Project"}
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
                label="Project Title *"
                type="text"
                placeholder="Enter project title"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />

              <div className="space-y-1.5">
                <label className="font-mono-label text-[10px]" style={{ color: "#71717A" }}>
                  DESCRIPTION *
                </label>
                <textarea
                  placeholder="Enter project details and goals..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full rounded-xl border border-[#27272A] bg-[#0A0A0C] px-4 py-3 text-white placeholder-zinc-650 placeholder-zinc-500 outline-none transition focus:border-zinc-400 text-sm min-h-[80px]"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Deadline *"
                  type="date"
                  value={deadline}
                  onChange={(e) => setDeadline(e.target.value)}
                  required
                />

                <Input
                  label="Budget (USD)"
                  type="number"
                  placeholder="e.g. 25000"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                />
              </div>

              {/* Status Custom Dropdown */}
              <Select
                label="PROJECT STATUS"
                value={status}
                onChange={setStatus}
                options={[
                  { value: "Planning", label: "Planning" },
                  { value: "In Progress", label: "In Progress" },
                  { value: "On Hold", label: "On Hold" },
                  { value: "Completed", label: "Completed" },
                ]}
              />

              {/* Employees checklist */}
              <div className="space-y-1.5">
                <label className="font-mono-label text-[10px] flex items-center gap-1.5" style={{ color: "#71717A" }}>
                  <FiUsers size={14} /> ASSIGN DEVELOPER NODES
                </label>
                <div className="max-h-[140px] overflow-y-auto rounded-xl border border-[#27272A] p-3 space-y-2 bg-[#0A0A0C]">
                  {employees.filter((emp) => emp.status === "Active").length === 0 ? (
                    <p className="text-xs text-zinc-500 text-center py-4">No active nodes to assign.</p>
                  ) : (
                    employees
                      .filter((emp) => emp.status === "Active")
                      .map((emp) => (
                        <label
                          key={emp.id}
                          className="flex items-center gap-3 p-2 rounded hover:bg-[#18181B] hover:text-white transition cursor-pointer text-sm text-zinc-300"
                        >
                          <input
                            type="checkbox"
                            checked={assignedEmployees.includes(emp.id)}
                            onChange={() => handleEmployeeToggle(emp.id)}
                            className="rounded border-[#27272A] bg-[#0A0A0C] text-white focus:ring-0 focus:ring-offset-0 h-4 w-4 cursor-pointer"
                          />
                          <div className="flex flex-col">
                            <span className="font-semibold text-white text-xs">{emp.name}</span>
                            <span className="text-[10px] text-zinc-500 mt-0.5">{emp.designation} ({emp.department})</span>
                          </div>
                        </label>
                      ))
                  )}
                </div>
              </div>

              <div className="mt-6 flex justify-end gap-3 pt-4" style={{ borderTop: "1px solid #27272A" }}>
                <Button variant="outline" onClick={handleCloseModal}>
                  Cancel
                </Button>
                <Button type="submit">
                  {editingProject ? "Save Changes" : "Initialize Project"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}

export default HRProjects;
