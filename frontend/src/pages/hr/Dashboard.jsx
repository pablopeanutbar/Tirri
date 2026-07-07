import DashboardLayout from "../../layouts/DashboardLayout";
import { useAuth, useData } from "../../hooks";
import { FiFolder, FiCheckSquare, FiTrendingUp } from "react-icons/fi";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

function HRDashboard() {
  const { user } = useAuth();
  const { projects, tasks } = useData();

  // Calculations
  const activeProjectsCount = projects.length;
  const completedTasksCount = tasks.filter((t) => t.status === "Completed").length;
  const completionRate = tasks.length > 0 ? Math.round((completedTasksCount / tasks.length) * 100) : 0;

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

  return (
    <DashboardLayout>
      <motion.div
        className="space-y-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Welcome Section */}
        <motion.div variants={itemVariants} className="flex flex-col gap-1.5">
          <span className="font-mono-label text-[10px]" style={{ color: "#71717A" }}>
            WORKSPACE CONSOLE
          </span>
          <h1 className="text-2xl font-bold tracking-tight text-white">
            Welcome back, {user?.name || "Manager"}
          </h1>
          <p className="text-xs text-zinc-400">
            Real-time status updates of active developer nodes and project vectors.
          </p>
        </motion.div>

        {/* Quick Analytics Cards (Cleaned up, non-clickable, 3-column format) */}
        <motion.div
          variants={itemVariants}
          className="grid gap-6 sm:grid-cols-3"
        >
          {/* Card 1: Active Projects */}
          <div
            className="p-5 rounded-2xl border flex items-center justify-between"
            style={{
              background: "#18181B",
              borderColor: "#27272A",
            }}
          >
            <div>
              <span className="font-mono-label text-[9px]" style={{ color: "#71717A" }}>
                Active Projects
              </span>
              <h3 className="mt-1 text-2xl font-bold text-white tracking-tight">
                {activeProjectsCount}
              </h3>
            </div>
            <div
              className="flex h-9 w-9 items-center justify-center rounded border shrink-0"
              style={{
                background: "#0A0A0C",
                borderColor: "#27272A",
              }}
            >
              <FiFolder size={16} className="text-zinc-400" />
            </div>
          </div>

          {/* Card 2: Tasks */}
          <div
            className="p-5 rounded-2xl border flex items-center justify-between"
            style={{
              background: "#18181B",
              borderColor: "#27272A",
            }}
          >
            <div>
              <span className="font-mono-label text-[9px]" style={{ color: "#71717A" }}>
                Tasks Backlog
              </span>
              <h3 className="mt-1 text-2xl font-bold text-white tracking-tight">
                {tasks.length}
              </h3>
            </div>
            <div
              className="flex h-9 w-9 items-center justify-center rounded border shrink-0"
              style={{
                background: "#0A0A0C",
                borderColor: "#27272A",
              }}
            >
              <FiCheckSquare size={16} className="text-zinc-400" />
            </div>
          </div>

          {/* Card 3: Overall Project Completion Rate */}
          <div
            className="p-5 rounded-2xl border flex items-center justify-between"
            style={{
              background: "#18181B",
              borderColor: "#27272A",
            }}
          >
            <div>
              <span className="font-mono-label text-[9px]" style={{ color: "#71717A" }}>
                Overall Project Completion Rate
              </span>
              <h3 className="mt-1 text-2xl font-bold text-white tracking-tight font-mono">
                {completionRate}%
              </h3>
            </div>
            <div
              className="flex h-9 w-9 items-center justify-center rounded border shrink-0"
              style={{
                background: "#0A0A0C",
                borderColor: "#27272A",
              }}
            >
              <FiTrendingUp size={16} className="text-emerald-450 text-emerald-400" />
            </div>
          </div>
        </motion.div>

        {/* Dashboard Split Sections */}
        <motion.div
          variants={itemVariants}
          className="grid gap-8 lg:grid-cols-3"
        >
          {/* Active Projects List */}
          <div
            className="lg:col-span-2 p-6 space-y-4"
            style={{
              background: "#18181B",
              border: "1px solid #27272A",
              borderRadius: "16px",
            }}
          >
            <div className="flex items-center justify-between">
              <span className="font-mono-label text-[10px]" style={{ color: "#71717A" }}>
                Active Timelines
              </span>
              <Link
                to="/hr/projects"
                className="font-mono-label text-[9px] hover:text-white transition-colors link-underline"
                style={{ color: "#A1A1AA" }}
              >
                View Architecture
              </Link>
            </div>
            
            <div className="divide-y divide-[#27272A] border-t border-[#27272A]/50">
              {projects.length === 0 ? (
                <p className="text-xs text-zinc-500 py-6 italic text-center">
                  No active projects currently synchronized.
                </p>
              ) : (
                projects.map((proj) => {
                  const projTasks = tasks.filter((t) => t.projectId === proj.id);
                  const completedProjTasks = projTasks.filter((t) => t.status === "Completed").length;
                  const progress = projTasks.length > 0 ? Math.round((completedProjTasks / projTasks.length) * 100) : 0;

                  return (
                    <div key={proj.id} className="py-5 space-y-2.5">
                      <div className="flex items-center justify-between text-xs font-semibold">
                        <span className="text-white">{proj.name}</span>
                        <span className="font-mono text-zinc-400">{progress}%</span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-[#0A0A0C] border border-[#27272A]/40 overflow-hidden">
                        <motion.div
                          className="h-full bg-white rounded-full"
                          initial={{ width: 0 }}
                          animate={{ width: `${progress}%` }}
                          transition={{ duration: 0.4, ease: "easeOut" }}
                        />
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Recent Tasks List */}
          <div
            className="p-6 space-y-4"
            style={{
              background: "#18181B",
              border: "1px solid #27272A",
              borderRadius: "16px",
            }}
          >
            <div className="flex items-center justify-between">
              <span className="font-mono-label text-[10px]" style={{ color: "#71717A" }}>
                Telemetry Log
              </span>
              <Link
                to="/hr/tasks"
                className="font-mono-label text-[9px] hover:text-white transition-colors link-underline"
                style={{ color: "#A1A1AA" }}
              >
                Inspect All
              </Link>
            </div>
            
            <div className="space-y-2.5">
              {tasks.length === 0 ? (
                <p className="text-xs text-zinc-500 py-6 italic text-center">
                  No task modules initialized.
                </p>
              ) : (
                tasks.slice(-4).reverse().map((t) => (
                  <div
                    key={t.id}
                    className="flex items-center justify-between gap-3 p-3 rounded-lg border transition-colors hover:border-zinc-700"
                    style={{
                      background: "#0A0A0C",
                      borderColor: "#27272A",
                    }}
                  >
                    <div className="space-y-1 truncate pr-2">
                      <div className="text-xs font-medium text-white truncate">{t.title}</div>
                      <div className="text-[9px] text-zinc-500 font-mono">DUE: {t.deadline}</div>
                    </div>
                    
                    <span
                      className={`inline-block rounded px-2 py-0.5 text-[9px] font-bold font-mono uppercase tracking-wider ${
                        t.status === "Completed"
                          ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                          : t.status === "In Progress"
                          ? "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                          : "bg-zinc-800 text-zinc-400 border border-zinc-700"
                      }`}
                    >
                      {t.status}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </DashboardLayout>
  );
}

export default HRDashboard;