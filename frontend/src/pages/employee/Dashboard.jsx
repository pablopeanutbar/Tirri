import DashboardLayout from "../../layouts/DashboardLayout";
import { useAuth, useData } from "../../hooks";
import { FiCheckSquare, FiClock, FiActivity, FiFolder } from "react-icons/fi";
import { Link } from "react-router-dom";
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
          <Link
            to="/employee/projects"
            className="group p-5 transition-all duration-200 rounded-2xl border"
            style={{ background: "#18181B", borderColor: "#27272A" }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#3f3f46"; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = "#27272A"; }}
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
          </Link>

          <Link
            to="/employee/tasks"
            className="group p-5 transition-all duration-200 rounded-2xl border"
            style={{ background: "#18181B", borderColor: "#27272A" }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#3f3f46"; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = "#27272A"; }}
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
          </Link>

          <Link
            to="/employee/tasks"
            className="group p-5 transition-all duration-200 rounded-2xl border"
            style={{ background: "#18181B", borderColor: "#27272A" }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#3f3f46"; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = "#27272A"; }}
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
          </Link>

          <Link
            to="/employee/tasks"
            className="group p-5 transition-all duration-200 rounded-2xl border"
            style={{ background: "#18181B", borderColor: "#27272A" }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#3f3f46"; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = "#27272A"; }}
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
          </Link>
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
                YOUR PROJECTS COMMITMENTS
              </span>
              <Link to="/employee/projects" className="font-mono-label text-[9px] hover:text-white transition-colors link-underline" style={{ color: "#A1A1AA" }}>
                View All
              </Link>
            </div>
            
            <div className="divide-y divide-[#27272A]/50 border-t border-[#27272A]/50">
              {myProjects.length === 0 ? (
                <p className="text-xs text-zinc-500 py-6 italic text-center">You are not currently assigned to any projects.</p>
              ) : (
                myProjects.slice(0, 3).map((proj) => {
                  const projTasks = tasks.filter((t) => t.projectId === proj.id);
                  const completedProjTasks = projTasks.filter((t) => t.status === "Completed").length;
                  const progress = projTasks.length > 0 ? Math.round((completedProjTasks / projTasks.length) * 100) : 0;

                  return (
                    <div key={proj.id} className="py-4 first:pt-0 last:pb-0 space-y-3">
                      <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-white">{proj.name}</span>
                          <select
                            value={proj.status}
                            onChange={(e) => updateProject(proj.id, { status: e.target.value })}
                            className="text-[9px] font-bold text-zinc-400 bg-[#0A0A0C] border border-[#27272A] rounded px-2 py-0.5 outline-none cursor-pointer focus:border-zinc-400 transition"
                          >
                            <option value="Planning">Planning</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Completed">Completed</option>
                          </select>
                        </div>
                        <span className="font-bold text-zinc-400 font-mono">{progress}%</span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-[#0A0A0C] border border-[#27272A]/40 overflow-hidden">
                        <div className="h-full bg-white rounded-full transition-all duration-350" style={{ width: `${progress}%` }}></div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Pending Tasks Queue */}
          <div
            className="rounded-2xl p-6 border space-y-4"
            style={{ background: "#18181B", borderColor: "#27272A" }}
          >
            <div className="flex items-center justify-between">
              <span className="font-mono-label text-[10px]" style={{ color: "#71717A" }}>
                IMMEDIATE BACKLOG
              </span>
              <Link to="/employee/tasks" className="font-mono-label text-[9px] hover:text-white transition-colors link-underline" style={{ color: "#A1A1AA" }}>
                View Tasks
              </Link>
            </div>
            
            <div className="space-y-3 border-t border-[#27272A]/50 pt-4">
              {myTasks.filter((t) => t.status !== "Completed").length === 0 ? (
                <p className="text-xs text-zinc-500 py-6 italic text-center">All caught up! No incomplete tasks.</p>
              ) : (
                myTasks
                  .filter((t) => t.status !== "Completed")
                  .slice(0, 4)
                  .map((t) => (
                    <div
                      key={t.id}
                      className="flex items-start justify-between gap-3 p-3 rounded-xl border"
                      style={{ background: "#0A0A0C/30", borderColor: "#27272A/80" }}
                    >
                      <div className="space-y-0.5 flex-1 min-w-0">
                        <div className="text-xs font-semibold text-white truncate">{t.title}</div>
                        <div className="text-[9px] text-zinc-500 font-mono mt-0.5">Due: {t.deadline}</div>
                      </div>
                      <div className="flex flex-col items-end gap-2 shrink-0">
                        <span className={`inline-block rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider ${
                          t.priority === "High"
                            ? "bg-rose-500/10 text-rose-450 text-rose-450 border border-rose-500/20"
                            : t.priority === "Medium"
                            ? "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                            : "bg-blue-500/10 text-blue-450 text-blue-400 border border-blue-500/20"
                        }`}>
                          {t.priority}
                        </span>
                        
                        <select
                          value={t.status}
                          onChange={(e) => updateTask(t.id, { status: e.target.value })}
                          className="text-[9px] font-bold text-zinc-400 bg-[#0A0A0C] border border-[#27272A] rounded px-1.5 py-0.5 outline-none cursor-pointer focus:border-zinc-400 transition"
                        >
                          <option value="Pending">Pending</option>
                          <option value="In Progress">In Progress</option>
                          <option value="Completed">Completed</option>
                        </select>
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
