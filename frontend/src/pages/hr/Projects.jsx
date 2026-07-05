import { useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import { useData } from "../../hooks";
import { FiPlus, FiSearch, FiX, FiUsers } from "react-icons/fi";
import Button from "../../components/ui/Buttons/Button";
import Input from "../../components/ui/Input/Input";
import ProjectCard from "../../components/ui/ProjectCard";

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

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError("");

    if (!name || !description || !deadline || !budget) {
      setFormError("Please fill in all required fields.");
      return;
    }

    const projectData = {
      name,
      description,
      status,
      deadline,
      budget,
      assignedEmployees,
    };

    if (editingProject) {
      updateProject(editingProject.id, projectData);
    } else {
      addProject(projectData);
    }

    handleCloseModal();
  };

  const handleDelete = (id, projName) => {
    if (window.confirm(`Are you sure you want to delete project "${projName}"? This will also delete all associated tasks.`)) {
      deleteProject(id);
    }
  };

  const filteredProjects = projects.filter(
    (proj) =>
      proj.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      proj.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Projects</h1>
            <p className="mt-1 text-sm text-slate-500">
              Create and manage projects, assign team members, and set budgets.
            </p>
          </div>
          <Button onClick={handleOpenAddModal} className="cursor-pointer">
            <FiPlus className="mr-2" /> Add Project
          </Button>
        </div>

        {/* Filters */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="relative flex-1 max-w-md">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
              <FiSearch />
            </span>
            <input
              type="text"
              placeholder="Search projects..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>
          <div className="text-sm font-medium text-slate-500 bg-slate-100 py-2 px-4 rounded-xl">
            Total Projects: {filteredProjects.length}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {filteredProjects.length === 0 ? (
            <div className="col-span-full rounded-2xl border border-dashed border-slate-200 p-12 text-center text-slate-400">
              No projects found. Create a new one to get started!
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
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4 animate-fade-in">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl border border-slate-100 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b pb-4">
              <h3 className="text-xl font-bold text-slate-900">
                {editingProject ? "Edit Project" : "Add New Project"}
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
                label="Project Title *"
                type="text"
                placeholder="Enter project title"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Description *</label>
                <textarea
                  placeholder="Enter project details and goals..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 text-sm min-h-[80px]"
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
                  label="Budget (USD) *"
                  type="number"
                  placeholder="e.g. 25000"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Project Status</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 text-sm"
                >
                  <option value="Planning">Planning</option>
                  <option value="In Progress">In Progress</option>
                  <option value="On Hold">On Hold</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>

              {/* Employees checklist */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 flex items-center gap-1.5">
                  <FiUsers size={16} /> Assign Employees
                </label>
                <div className="max-h-[140px] overflow-y-auto rounded-xl border border-slate-200 p-3 space-y-2 bg-white">
                  {employees.filter((emp) => emp.status === "Active").length === 0 ? (
                    <p className="text-xs text-slate-400 text-center py-4">No active employees to assign.</p>
                  ) : (
                    employees
                      .filter((emp) => emp.status === "Active")
                      .map((emp) => (
                        <label
                          key={emp.id}
                          className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50 transition cursor-pointer text-sm"
                        >
                          <input
                            type="checkbox"
                            checked={assignedEmployees.includes(emp.id)}
                            onChange={() => handleEmployeeToggle(emp.id)}
                            className="rounded border-slate-300 text-blue-600 focus:ring-blue-500 h-4 w-4"
                          />
                          <div className="flex flex-col">
                            <span className="font-semibold text-slate-800">{emp.name}</span>
                            <span className="text-xs text-slate-400">{emp.designation} ({emp.department})</span>
                          </div>
                        </label>
                      ))
                  )}
                </div>
              </div>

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
                  {editingProject ? "Save Changes" : "Create Project"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}

export default HRProjects;
