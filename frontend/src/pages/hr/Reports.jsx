import DashboardLayout from "../../layouts/DashboardLayout";
import { useData } from "../../hooks";
import { FiCheckCircle, FiClock, FiActivity, FiFolder } from "react-icons/fi";
import { motion } from "framer-motion";

function HRReports() {
  const { projects, tasks } = useData();

  // Calculation utilities
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.status === "Completed").length;
  const inProgressTasks = tasks.filter((t) => t.status === "In Progress").length;
  const pendingTasks = tasks.filter((t) => t.status === "Pending").length;

  const taskCompletionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  // Project breakdown
  const projectStats = projects.map((proj) => {
    const projTasks = tasks.filter((t) => t.projectId === proj.id);
    const totalProjTasks = projTasks.length;
    const completedProjTasks = projTasks.filter((t) => t.status === "Completed").length;
    const progress = totalProjTasks > 0 ? Math.round((completedProjTasks / totalProjTasks) * 100) : 0;

    return {
      ...proj,
      totalTasks: totalProjTasks,
      completedTasks: completedProjTasks,
      progress,
    };
  });

  // Stagger configurations (matching HR Dashboard)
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
            WORKSPACE TELEMETRY REPORTS
          </span>
          <h1 className="text-2xl font-bold tracking-tight text-white mt-1">Reports & Analytics</h1>
          <p className="text-xs text-zinc-400 mt-1">
            Monitor real-time task completion, project statuses, and overall resource allocation.
          </p>
        </motion.div>

        {/* Global Stats Grid */}
        <motion.div variants={itemVariants} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {/* Card 1 */}
          <div
            className="p-5 rounded-2xl border flex items-center gap-4"
            style={{ background: "#18181B", borderColor: "#27272A" }}
          >
            <div
              className="flex h-10 w-10 items-center justify-center rounded border shrink-0"
              style={{ background: "#0A0A0C", borderColor: "#27272A" }}
            >
              <FiFolder size={18} className="text-zinc-400" />
            </div>
            <div>
              <span className="font-mono-label text-[9px]" style={{ color: "#71717A" }}>Total Projects</span>
              <div className="text-xl font-bold text-white tracking-tight mt-0.5">{projects.length}</div>
            </div>
          </div>

          {/* Card 2 */}
          <div
            className="p-5 rounded-2xl border flex items-center gap-4"
            style={{ background: "#18181B", borderColor: "#27272A" }}
          >
            <div
              className="flex h-10 w-10 items-center justify-center rounded border shrink-0"
              style={{ background: "#0A0A0C", borderColor: "#27272A" }}
            >
              <FiClock size={18} className="text-zinc-400" />
            </div>
            <div>
              <span className="font-mono-label text-[9px]" style={{ color: "#71717A" }}>Tasks Pending</span>
              <div className="text-xl font-bold text-white tracking-tight mt-0.5 font-mono">{pendingTasks}</div>
            </div>
          </div>

          {/* Card 3 */}
          <div
            className="p-5 rounded-2xl border flex items-center gap-4"
            style={{ background: "#18181B", borderColor: "#27272A" }}
          >
            <div
              className="flex h-10 w-10 items-center justify-center rounded border shrink-0"
              style={{ background: "#0A0A0C", borderColor: "#27272A" }}
            >
              <FiActivity size={18} className="text-zinc-400" />
            </div>
            <div>
              <span className="font-mono-label text-[9px]" style={{ color: "#71717A" }}>In Progress</span>
              <div className="text-xl font-bold text-white tracking-tight mt-0.5 font-mono">{inProgressTasks}</div>
            </div>
          </div>

          {/* Card 4 */}
          <div
            className="p-5 rounded-2xl border flex items-center gap-4"
            style={{ background: "#18181B", borderColor: "#27272A" }}
          >
            <div
              className="flex h-10 w-10 items-center justify-center rounded border shrink-0"
              style={{ background: "#0A0A0C", borderColor: "#27272A" }}
            >
              <FiCheckCircle size={18} className="text-emerald-400" />
            </div>
            <div>
              <span className="font-mono-label text-[9px]" style={{ color: "#71717A" }}>Completed</span>
              <div className="text-xl font-bold text-white tracking-tight mt-0.5 font-mono">{completedTasks}</div>
            </div>
          </div>
        </motion.div>

        {/* Global Progress Card */}
        <motion.div
          variants={itemVariants}
          className="p-6 rounded-2xl border"
          style={{ background: "#18181B", borderColor: "#27272A" }}
        >
          <span className="font-mono-label text-[10px]" style={{ color: "#71717A" }}>
            OVERALL TASK COMPLETION RATE
          </span>
          <div className="mt-4 flex items-center gap-4">
            <div className="relative h-2 w-full rounded-full bg-[#0A0A0C] border border-[#27272A]/40 overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-white"
                initial={{ width: 0 }}
                animate={{ width: `${taskCompletionRate}%` }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              />
            </div>
            <span className="text-lg font-bold text-white shrink-0 font-mono">{taskCompletionRate}%</span>
          </div>
          <div
            className="mt-6 grid grid-cols-3 text-[10px] font-semibold font-mono text-zinc-500 pt-4"
            style={{ borderTop: "1px solid rgba(39, 39, 42, 0.4)" }}
          >
            <div className="text-center">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-zinc-550 mr-1.5" style={{ background: "#71717A" }}></span>
              PENDING: {pendingTasks}
            </div>
            <div className="text-center" style={{ borderLeft: "1px solid rgba(39, 39, 42, 0.4)", borderRight: "1px solid rgba(39, 39, 42, 0.4)" }}>
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-blue-500 mr-1.5"></span>
              IN PROGRESS: {inProgressTasks}
            </div>
            <div className="text-center">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500 mr-1.5"></span>
              COMPLETED: {completedTasks}
            </div>
          </div>
        </motion.div>

        {/* Projects Progress Breakdown */}
        <motion.div
          variants={itemVariants}
          className="p-6 rounded-2xl border space-y-4"
          style={{ background: "#18181B", borderColor: "#27272A" }}
        >
          <div>
            <span className="font-mono-label text-[10px]" style={{ color: "#71717A" }}>
              PROJECT PERFORMANCE VECTORS
            </span>
            <p className="text-[10px] text-zinc-500 mt-1 uppercase font-semibold">Completion rate per active project based on assigned tasks.</p>
          </div>
          
          <div className="space-y-5 border-t border-[#27272A]/50 pt-4">
            {projectStats.length === 0 ? (
              <p className="text-xs text-zinc-500 py-6 italic text-center">No projects to evaluate.</p>
            ) : (
              projectStats.map((proj) => (
                <div key={proj.id} className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <div>
                      <span className="text-white">{proj.name}</span>
                      <span className="ml-2 text-[10px] text-zinc-500 font-mono">
                        ({proj.completedTasks}/{proj.totalTasks} Tasks)
                      </span>
                    </div>
                    <span className="font-mono text-zinc-400">{proj.progress}%</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-[#0A0A0C] border border-[#27272A]/40 overflow-hidden">
                    <motion.div
                      className={`h-full rounded-full`}
                      style={{
                        background:
                          proj.progress === 100
                            ? "#10b981"
                            : proj.progress > 50
                            ? "#ffffff"
                            : proj.progress > 0
                            ? "#f59e0b"
                            : "#27272A",
                      }}
                      initial={{ width: 0 }}
                      animate={{ width: `${proj.progress}%` }}
                      transition={{ duration: 0.5, ease: "easeOut" }}
                    />
                  </div>
                </div>
              ))
            )}
          </div>
        </motion.div>
      </motion.div>
    </DashboardLayout>
  );
}

export default HRReports;
