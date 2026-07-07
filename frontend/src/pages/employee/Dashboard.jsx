import DashboardLayout from "../../layouts/DashboardLayout";
import { useAuth, useData } from "../../hooks";
import { FiCheckSquare, FiClock, FiActivity, FiFolder } from "react-icons/fi";
import { motion } from "framer-motion";

function EmployeeDashboard() {
  const { user } = useAuth();
  const { employees, tasks, projects, updateProject, updateTask } = useData();

  // Find the current employee ID matching the logged in user's email
  const currentEmployee = employees.find(
    (emp) => emp.email.toLowerCase() === user?.email.toLowerCase()
  );

  const empId = currentEmployee?.id || "";

  // Tasks assigned to this employee
  const myTasks = tasks.filter((t) => t.assignedTo === empId);
  const myPendingTasks = myTasks.filter((t) => t.status === "Pending");
  const myInProgressTasks = myTasks.filter((t) => t.status === "In Progress");
  const myCompletedTasks = myTasks.filter((t) => t.status === "Completed");

  // Projects where this employee is assigned
  const myProjects = projects.filter((p) => p.assignedEmployees.includes(empId));

  // Group tasks by project
  const tasksByProject = myProjects.map((proj) => {
    const projTasks = myTasks.filter((t) => t.projectId === proj.id);
    return {
      project: proj,
      tasks: projTasks,
    };
  }).filter(group => group.tasks.length > 0);

  // Animation variants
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
        {/* Welcome Banner */}
        <motion.div variants={itemVariants}>
          <span className="font-mono-label text-[10px]" style={{ color: "#71717A" }}>
            MEMBER CONSOLE OVERVIEW
          </span>
          <h1 className="text-2xl font-bold tracking-tight text-white mt-1">
            Hello, {user?.name || "Team Member"}!
          </h1>
          <p className="text-xs text-zinc-400 mt-1">
            Here's a review of your current tasks and active project commitments.
          </p>
        </motion.div>

        {/* Dynamic Metric Cards */}
        <motion.div variants={itemVariants} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div
            className="p-5 rounded-2xl border"
            style={{ background: "#18181B", borderColor: "#27272A" }}
          >
            <div className="flex items-center justify-between">
              <div>
                <span className="font-mono-label text-[9px]" style={{ color: "#71717A" }}>Assigned Projects</span>
                <h3 className="mt-1 text-2xl font-bold text-white tracking-tight">{myProjects.length}</h3>
              </div>
              <div
                className="flex h-9 w-9 items-center justify-center rounded border shrink-0 transition-colors"
                style={{ background: "#0A0A0C", borderColor: "#27272A" }}
              >
                <FiFolder size={16} className="text-zinc-400" />
              </div>
            </div>
          </div>

          <div
            className="p-5 rounded-2xl border"
            style={{ background: "#18181B", borderColor: "#27272A" }}
          >
            <div className="flex items-center justify-between">
              <div>
                <span className="font-mono-label text-[9px]" style={{ color: "#71717A" }}>Pending Tasks</span>
                <h3 className="mt-1 text-2xl font-bold text-white tracking-tight font-mono">{myPendingTasks.length}</h3>
              </div>
              <div
                className="flex h-9 w-9 items-center justify-center rounded border shrink-0 transition-colors"
                style={{ background: "#0A0A0C", borderColor: "#27272A" }}
              >
                <FiClock size={16} className="text-zinc-400" />
              </div>
            </div>
          </div>

          <div
            className="p-5 rounded-2xl border"
            style={{ background: "#18181B", borderColor: "#27272A" }}
          >
            <div className="flex items-center justify-between">
              <div>
                <span className="font-mono-label text-[9px]" style={{ color: "#71717A" }}>In Progress</span>
                <h3 className="mt-1 text-2xl font-bold text-white tracking-tight font-mono">{myInProgressTasks.length}</h3>
              </div>
              <div
                className="flex h-9 w-9 items-center justify-center rounded border shrink-0 transition-colors"
                style={{ background: "#0A0A0C", borderColor: "#27272A" }}
              >
                <FiActivity size={16} className="text-zinc-400" />
              </div>
            </div>
          </div>

          <div
            className="p-5 rounded-2xl border"
            style={{ background: "#18181B", borderColor: "#27272A" }}
          >
            <div className="flex items-center justify-between">
              <div>
                <span className="font-mono-label text-[9px]" style={{ color: "#71717A" }}>Completed Tasks</span>
                <h3 className="mt-1 text-2xl font-bold text-white tracking-tight font-mono">{myCompletedTasks.length}</h3>
              </div>
              <div
                className="flex h-9 w-9 items-center justify-center rounded border shrink-0 transition-colors"
                style={{ background: "#0A0A0C", borderColor: "#27272A" }}
              >
                <FiCheckSquare size={16} className="text-emerald-400" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Main Split Grid */}
        <motion.div variants={itemVariants} className="grid gap-6 lg:grid-cols-3">
          {/* Projects Progress List */}
          <div
            className="lg:col-span-2 rounded-2xl p-6 border space-y-4"
            style={{ background: "#18181B", borderColor: "#27272A" }}
          >
            <div className="flex items-center justify-between">
              <span className="font-mono-label text-[10px]" style={{ color: "#71717A" }}>
                YOUR PROJECTS
              </span>
            </div>
            
            <div className="space-y-6">
              {myProjects.length === 0 ? (
                <p className="text-xs text-zinc-500 py-6 italic text-center">You are not currently assigned to any projects.</p>
              ) : (
                myProjects.slice(0, 3).map((proj) => {
                  const projTasks = tasks.filter((t) => t.projectId === proj.id);
                  const completedProjTasks = projTasks.filter((t) => t.status === "Completed").length;
                  const progress = projTasks.length > 0 ? Math.round((completedProjTasks / projTasks.length) * 100) : 0;
 
                  return (
                    <div key={proj.id} className="py-5 first:pt-0 last:pb-0 space-y-4">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="space-y-1.5">
                          <div className="flex flex-wrap items-center gap-2.5">
                            <span className="text-base font-bold text-white tracking-tight">{proj.name}</span>
                            <span className={`inline-block rounded px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider font-mono border ${
                              proj.status === "Completed"
                                ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                                : proj.status === "In Progress"
                                ? "bg-blue-500/10 text-blue-400 border-blue-500/20"
                                : "bg-zinc-500/10 text-zinc-400 border-zinc-500/20"
                            }`}>
                              {proj.status}
                            </span>
                          </div>
                          <div className="text-xs text-zinc-400 flex items-center gap-1.5">
                            <span className="font-mono-label text-[8px]" style={{ color: "#71717A", letterSpacing: "0.05em" }}>DUE / DEADLINE:</span>
                            <span className="font-semibold text-zinc-300">{proj.deadline}</span>
                          </div>
                        </div>
                        <div className="flex flex-col items-start sm:items-end">
                          <span className="font-mono-label text-[8px]" style={{ color: "#71717A" }}>COMPLETION RATE</span>
                          <span className="text-lg font-bold text-white font-mono mt-0.5">{progress}%</span>
                        </div>
                      </div>
                      <div className="h-2 w-full rounded-full bg-[#0A0A0C] border border-[#27272A] overflow-hidden">
                        <div className="h-full bg-white rounded-full transition-all duration-350" style={{ width: `${progress}%` }}></div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Tasks Grouped by Project */}
          <div
            className="rounded-2xl p-6 border space-y-4"
            style={{ background: "#18181B", borderColor: "#27272A" }}
          >
            <div className="flex items-center justify-between">
              <span className="font-mono-label text-[10px]" style={{ color: "#71717A" }}>
                TASKS BY PROJECT
              </span>
            </div>
            
            <div className="space-y-4 max-h-[350px] overflow-y-auto pr-1 pt-1">
              {tasksByProject.length === 0 ? (
                <p className="text-xs text-zinc-500 py-6 italic text-center">No assigned tasks.</p>
              ) : (
                tasksByProject.map((group) => (
                  <div key={group.project.id} className="space-y-2">
                    <div className="text-[9px] font-bold text-zinc-500 uppercase font-mono tracking-wider">
                      {group.project.name}
                    </div>
                    <div className="space-y-2 pl-2 border-l border-[#27272A]">
                      {group.tasks.map((t) => (
                        <div
                          key={t.id}
                          className="flex items-center justify-between gap-3 p-2.5 rounded-xl border"
                          style={{ background: "#0A0A0C", borderColor: "#27272A" }}
                        >
                          <span className="text-xs font-semibold text-white truncate">{t.title}</span>
                          <span className={`inline-block rounded px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wider font-mono border ${
                            t.status === "Completed"
                              ? "bg-emerald-500/10 text-emerald-450 text-emerald-400 border-emerald-500/20"
                              : t.status === "In Progress"
                              ? "bg-blue-500/10 text-blue-400 border-blue-500/20"
                              : "bg-zinc-500/10 text-zinc-400 border-zinc-500/20"
                          }`}>
                            {t.status}
                          </span>
                        </div>
                      ))}
                    </div>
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

export default EmployeeDashboard;
