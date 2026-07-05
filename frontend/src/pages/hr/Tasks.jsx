import { useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import { useData } from "../../hooks";
import { FiPlus, FiSearch, FiX } from "react-icons/fi";
import Button from "../../components/ui/Buttons/Button";
import Input from "../../components/ui/Input/Input";
import TaskCard from "../../components/ui/TaskCard";

function HRTasks() {
  const { tasks, projects, employees, addTask, updateTask, deleteTask } = useData();
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  // Form states
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [projectId, setProjectId] = useState("");
  const [assignedTo, setAssignedTo] = useState("");
  const [deadline, setDeadline] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [status, setStatus] = useState("Pending");
  const [formError, setFormError] = useState("");

  const handleOpenAddModal = () => {
    setEditingTask(null);
    setTitle("");
    setDescription("");
    setProjectId("");
    setAssignedTo("");
    setDeadline("");
    setPriority("Medium");
    setStatus("Pending");
    setFormError("");
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (task) => {
    setEditingTask(task);
    setTitle(task.title);
    setDescription(task.description);
    setProjectId(task.projectId);
    setAssignedTo(task.assignedTo);
    setDeadline(task.deadline);
    setPriority(task.priority);
    setStatus(task.status);
    setFormError("");
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingTask(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError("");

    if (!title || !description || !projectId || !assignedTo || !deadline) {
      setFormError("Please fill in all required fields.");
      return;
    }

    const taskData = {
      title,
      description,
      projectId,
      assignedTo,
      deadline,
      priority,
      status,
    };

    if (editingTask) {
      updateTask(editingTask.id, taskData);
    } else {
      addTask(taskData);
    }

    handleCloseModal();
  };

  const handleDelete = (id, taskTitle) => {
    if (window.confirm(`Are you sure you want to delete task "${taskTitle}"?`)) {
      deleteTask(id);
    }
  };

  // Find employees assigned to the currently selected project
  const selectedProject = projects.find((p) => p.id === projectId);
  const eligibleEmployees = selectedProject
    ? employees.filter((emp) => selectedProject.assignedEmployees.includes(emp.id))
    : [];

  const filteredTasks = tasks.filter((t) => {
    const proj = projects.find((p) => p.id === t.projectId);
    const emp = employees.find((e) => e.id === t.assignedTo);
    const searchString = `${t.title} ${t.description} ${proj?.name || ""} ${emp?.name || ""}`.toLowerCase();
    return searchString.includes(searchTerm.toLowerCase());
  });

  const totalCount = filteredTasks.length;
  const pendingCount = filteredTasks.filter((t) => t.status === "Pending").length;
  const inProgressCount = filteredTasks.filter((t) => t.status === "In Progress").length;
  const completedCount = filteredTasks.filter((t) => t.status === "Completed").length;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Tasks</h1>
            <p className="mt-1 text-sm text-slate-500">
              Create tasks, set priority, assign to team members of specific projects, and monitor progress.
            </p>
          </div>
          <Button onClick={handleOpenAddModal} className="cursor-pointer">
            <FiPlus className="mr-2" /> Add Task
          </Button>
        </div>

        {/* Analytics stats */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-xs">
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">Total Tasks</div>
            <div className="mt-2 text-2xl font-bold text-slate-900">{totalCount}</div>
          </div>
          <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-xs">
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">Pending</div>
            <div className="mt-2 text-2xl font-bold text-slate-500">{pendingCount}</div>
          </div>
          <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-xs">
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">In Progress</div>
            <div className="mt-2 text-2xl font-bold text-blue-600">{inProgressCount}</div>
          </div>
          <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-xs">
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">Completed</div>
            <div className="mt-2 text-2xl font-bold text-emerald-600">{completedCount}</div>
          </div>
        </div>

        {/* Filter */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="relative flex-1 max-w-md">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
              <FiSearch />
            </span>
            <input
              type="text"
              placeholder="Search by title, description, project, assignee..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>
        </div>

        {/* Tasks List */}
        <div className="space-y-4">
          {filteredTasks.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-200 p-12 text-center text-slate-400">
              No tasks found. Create a new one!
            </div>
          ) : (
            filteredTasks.map((task) => {
              const project = projects.find((p) => p.id === task.projectId);
              const assignee = employees.find((e) => e.id === task.assignedTo);

              return (
                <TaskCard
                  key={task.id}
                  task={task}
                  projectName={project?.name || "Deleted Project"}
                  assignee={assignee}
                  onEdit={() => handleOpenEditModal(task)}
                  onDelete={() => handleDelete(task.id, task.title)}
                />
              );
            })
          )}
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4 animate-fade-in">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl border border-slate-100">
            <div className="flex items-center justify-between border-b pb-4">
              <h3 className="text-xl font-bold text-slate-900">
                {editingTask ? "Edit Task" : "Add New Task"}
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
                label="Task Title *"
                type="text"
                placeholder="Enter task title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Description *</label>
                <textarea
                  placeholder="Task details..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 text-sm min-h-[60px]"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Project *</label>
                  <select
                    value={projectId}
                    onChange={(e) => {
                      setProjectId(e.target.value);
                      setAssignedTo(""); // Reset assigned user when project changes
                    }}
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 text-sm"
                    required
                  >
                    <option value="">Select Project</option>
                    {projects.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Assign To *</label>
                  <select
                    value={assignedTo}
                    onChange={(e) => setAssignedTo(e.target.value)}
                    disabled={!projectId}
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 text-sm disabled:bg-slate-50 disabled:text-slate-400"
                    required
                  >
                    <option value="">{projectId ? "Select Assignee" : "Choose Project first"}</option>
                    {eligibleEmployees.map((emp) => (
                      <option key={emp.id} value={emp.id}>
                        {emp.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Deadline *"
                  type="date"
                  value={deadline}
                  onChange={(e) => setDeadline(e.target.value)}
                  required
                />

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Priority</label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 text-sm"
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Task Status</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 text-sm"
                >
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>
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
                  {editingTask ? "Save Changes" : "Assign Task"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}

export default HRTasks;
