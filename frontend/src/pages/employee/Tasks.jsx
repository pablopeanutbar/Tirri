import { useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import { useAuth, useData } from "../../hooks";
import { FiSearch } from "react-icons/fi";
import TaskCard from "../../components/ui/TaskCard";
import { motion } from "framer-motion";

function EmployeeTasks() {
  const { user } = useAuth();
  const { employees, tasks, projects, updateTask } = useData();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  // Current employee ID
  const currentEmployee = employees.find(
    (emp) => emp.email.toLowerCase() === user?.email.toLowerCase()
  );
  const empId = currentEmployee?.id || "";

  // Tasks assigned to this employee
  const myTasks = tasks.filter((t) => t.assignedTo === empId);

  const handleStatusChange = (taskId, newStatus) => {
    updateTask(taskId, { status: newStatus });
  };

  const filteredTasks = myTasks.filter((t) => {
    const proj = projects.find((p) => p.id === t.projectId);
    const searchString = `${t.title} ${t.description} ${proj?.name || ""}`.toLowerCase();
    const matchesSearch = searchString.includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "All" || t.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Animation variants (matching HR Dashboard)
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

  return (
    <DashboardLayout>
      <motion.div
        className="space-y-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Header */}
        <motion.div variants={itemVariants}>
          <span className="font-mono-label text-[10px]" style={{ color: "#71717A" }}>
            ASSIGNED TASK BACKLOG
          </span>
          <h1 className="text-2xl font-bold tracking-tight text-white mt-1">My Tasks</h1>
          <p className="text-xs text-zinc-400 mt-1">
            Track, execute, and update the status of your assigned tasks.
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div variants={itemVariants} className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="relative flex-1 max-w-md">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-zinc-500">
              <FiSearch />
            </span>
            <input
              type="text"
              placeholder="Search by title, description or project..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-xl border border-[#27272A] bg-[#18181B] py-2.5 pl-10 pr-4 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-zinc-400"
            />
          </div>

          <div
            className="flex gap-1.5 p-1 rounded-xl shrink-0 self-start sm:self-auto border"
            style={{ backgroundColor: "#18181B", borderColor: "#27272A" }}
          >
            {["All", "Pending", "In Progress", "Completed"].map((status) => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`rounded-lg px-4 py-1.5 text-xs font-bold transition cursor-pointer ${
                  statusFilter === status
                    ? "bg-[#0A0A0C] text-white border border-[#27272A]/70"
                    : "text-zinc-500 hover:text-white"
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Tasks List */}
        <motion.div variants={itemVariants} className="space-y-4">
          {filteredTasks.length === 0 ? (
            <div
              className="p-12 text-center border-dashed border-2 rounded-2xl"
              style={{ background: "rgba(24, 24, 27, 0.4)", borderColor: "#27272A", color: "#71717A" }}
            >
              No task vectors matched the filters in this queue.
            </div>
          ) : (
            filteredTasks.map((t) => {
              const project = projects.find((p) => p.id === t.projectId);

              return (
                <TaskCard
                  key={t.id}
                  task={t}
                  projectName={project?.name || "Deleted Project"}
                  onStatusChange={handleStatusChange}
                />
              );
            })
          )}
        </motion.div>
      </motion.div>
    </DashboardLayout>
  );
}

export default EmployeeTasks;
