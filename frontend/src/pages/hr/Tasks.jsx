import { useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import { useData } from "../../hooks";
import { FiPlus, FiSearch, FiX } from "react-icons/fi";
import Button from "../../components/ui/Buttons/Button";
import Input from "../../components/ui/Input/Input";
import TaskCard from "../../components/ui/TaskCard";
import Select from "../../components/ui/Select/Select";
import { motion } from "framer-motion";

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

  const handleSubmit = async (e) => {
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

    let res;
    if (editingTask) {
      res = await updateTask(editingTask.id, taskData);
    } else {
      res = await addTask(taskData);
    }

    if (res && !res.success) {
      setFormError(res.message);
    } else {
      handleCloseModal();
    }
  };

  const handleDelete = async (id, taskTitle) => {
    if (window.confirm(`Are you sure you want to delete task "${taskTitle}"?`)) {
      const res = await deleteTask(id);
      if (res && !res.success) {
        alert(res.message);
      }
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
      <motion.div
        className="space-y-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Header */}
        <motion.div variants={itemVariants} className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-white mt-1">Tasks</h1>
            <p className="text-xs text-zinc-400 mt-1">
              Create tasks, set priority, assign to team members of specific projects, and monitor progress.
            </p>
          </div>
          <Button onClick={handleOpenAddModal} className="cursor-pointer">
            <FiPlus className="mr-2" /> Add Task
          </Button>
        </motion.div>

        {/* Analytics stats */}
        <motion.div variants={itemVariants} className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div
            className="p-5 rounded-2xl border"
            style={{ background: "#18181B", borderColor: "#27272A" }}
          >
            <div className="font-mono-label text-[9px]" style={{ color: "#71717A" }}>Total Tasks</div>
            <div className="mt-2 text-2xl font-bold text-white tracking-tight">{totalCount}</div>
          </div>
          <div
            className="p-5 rounded-2xl border"
            style={{ background: "#18181B", borderColor: "#27272A" }}
          >
            <div className="font-mono-label text-[9px]" style={{ color: "#71717A" }}>Pending</div>
            <div className="mt-2 text-2xl font-bold text-zinc-400 tracking-tight font-mono">{pendingCount}</div>
          </div>
          <div
            className="p-5 rounded-2xl border"
            style={{ background: "#18181B", borderColor: "#27272A" }}
          >
            <div className="font-mono-label text-[9px]" style={{ color: "#71717A" }}>In Progress</div>
            <div className="mt-2 text-2xl font-bold text-blue-400 tracking-tight font-mono">{inProgressCount}</div>
          </div>
          <div
            className="p-5 rounded-2xl border"
            style={{ background: "#18181B", borderColor: "#27272A" }}
          >
            <div className="font-mono-label text-[9px]" style={{ color: "#71717A" }}>Completed</div>
            <div className="mt-2 text-2xl font-bold text-emerald-400 tracking-tight font-mono">{completedCount}</div>
          </div>
        </motion.div>

        {/* Filter */}
        <motion.div variants={itemVariants} className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="relative flex-1 max-w-md">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-zinc-500">
              <FiSearch />
            </span>
            <input
              type="text"
              placeholder="Search by title, description, project, assignee..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-xl border border-[#27272A] bg-[#18181B] py-2.5 pl-10 pr-4 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-zinc-400"
            />
          </div>
        </motion.div>

        {/* Tasks List */}
        <motion.div variants={itemVariants} className="space-y-4">
          {filteredTasks.length === 0 ? (
            <div
              className="p-12 text-center border-dashed border-2 rounded-2xl"
              style={{ background: "rgba(24, 24, 27, 0.4)", borderColor: "#27272A", color: "#71717A" }}
            >
              No task modules currently mapped. Initialize a task to populate backlog.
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
        </motion.div>
      </motion.div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
          <div
            className="w-full max-w-md rounded-2xl p-6 shadow-2xl border"
            style={{ background: "#18181B", borderColor: "#27272A" }}
          >
            <div className="flex items-center justify-between pb-4" style={{ borderBottom: "1px solid #27272A" }}>
              <h3 className="text-lg font-bold text-white">
                {editingTask ? "Edit Task Details" : "Initialize New Task"}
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
                label="Task Title *"
                type="text"
                placeholder="Enter task title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />

              <div className="space-y-1.5">
                <label className="font-mono-label text-[10px]" style={{ color: "#71717A" }}>
                  DESCRIPTION *
                </label>
                <textarea
                  placeholder="Task details..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full rounded-xl border border-[#27272A] bg-[#0A0A0C] px-4 py-3 text-white placeholder-zinc-650 placeholder-zinc-500 outline-none transition focus:border-zinc-400 text-sm min-h-[80px]"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                {/* Project Custom Dropdown */}
                <Select
                  label="PROJECT *"
                  value={projectId}
                  onChange={(val) => {
                    setProjectId(val);
                    setAssignedTo("");
                  }}
                  options={projects.map((p) => ({ value: p.id, label: p.name }))}
                  placeholder="Select Project"
                />

                {/* Assignee Custom Dropdown */}
                <Select
                  label="ASSIGN TO *"
                  value={assignedTo}
                  onChange={setAssignedTo}
                  disabled={!projectId}
                  options={eligibleEmployees.map((emp) => ({ value: emp.id, label: emp.name }))}
                  placeholder={projectId ? "Select Assignee" : "Choose Project first"}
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

                {/* Priority Custom Dropdown */}
                <Select
                  label="PRIORITY"
                  value={priority}
                  onChange={setPriority}
                  options={[
                    { value: "Low", label: "Low" },
                    { value: "Medium", label: "Medium" },
                    { value: "High", label: "High" },
                  ]}
                />
              </div>

              {/* Status Custom Dropdown */}
              <Select
                label="TASK STATUS"
                value={status}
                onChange={setStatus}
                options={[
                  { value: "Pending", label: "Pending" },
                  { value: "In Progress", label: "In Progress" },
                  { value: "Completed", label: "Completed" },
                ]}
              />

              <div className="mt-6 flex justify-end gap-3 pt-4" style={{ borderTop: "1px solid #27272A" }}>
                <Button variant="outline" onClick={handleCloseModal}>
                  Cancel
                </Button>
                <Button type="submit">
                  {editingTask ? "Save Changes" : "Assign Task"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}

export default HRTasks;
