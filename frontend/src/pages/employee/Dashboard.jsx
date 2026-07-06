import DashboardLayout from "../../layouts/DashboardLayout";
import { useAuth, useData } from "../../hooks";
import { FiCheckSquare, FiClock, FiActivity, FiFolder } from "react-icons/fi";
import { Link } from "react-router-dom";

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

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Welcome Banner */}
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
            Hello, {user?.name || "Team Member"}!
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Here's a review of your current tasks and active project commitments.
          </p>
        </div>

        {/* Dynamic Metric Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <Link to="/employee/projects" className="group rounded-2xl border border-slate-100 bg-white p-6 shadow-xs hover:border-blue-500 hover:shadow-md transition duration-300">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Assigned Projects</span>
                <h3 className="mt-1 text-3xl font-extrabold text-slate-900">{myProjects.length}</h3>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition duration-300">
                <FiFolder size={22} />
              </div>
            </div>
          </Link>

          <Link to="/employee/tasks" className="group rounded-2xl border border-slate-100 bg-white p-6 shadow-xs hover:border-blue-500 hover:shadow-md transition duration-300">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Pending Tasks</span>
                <h3 className="mt-1 text-3xl font-extrabold text-slate-900">{myPendingTasks.length}</h3>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-50 text-slate-600 group-hover:bg-slate-600 group-hover:text-white transition duration-300">
                <FiClock size={22} />
              </div>
            </div>
          </Link>

          <Link to="/employee/tasks" className="group rounded-2xl border border-slate-100 bg-white p-6 shadow-xs hover:border-blue-500 hover:shadow-md transition duration-300">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">In Progress</span>
                <h3 className="mt-1 text-3xl font-extrabold text-slate-900">{myInProgressTasks.length}</h3>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition duration-300">
                <FiActivity size={22} />
              </div>
            </div>
          </Link>

          <Link to="/employee/tasks" className="group rounded-2xl border border-slate-100 bg-white p-6 shadow-xs hover:border-blue-500 hover:shadow-md transition duration-300">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Completed Tasks</span>
                <h3 className="mt-1 text-3xl font-extrabold text-slate-900">{myCompletedTasks.length}</h3>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition duration-300">
                <FiCheckSquare size={22} />
              </div>
            </div>
          </Link>
        </div>

        {/* Main Split Grid */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Projects Progress List */}
          <div className="lg:col-span-2 rounded-2xl border border-slate-100 bg-white p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900">Your Projects</h3>
              <Link to="/employee/projects" className="text-xs font-semibold text-blue-600 hover:underline">
                View All
              </Link>
            </div>
            <div className="divide-y divide-slate-100">
              {myProjects.length === 0 ? (
                <p className="text-sm text-slate-400 py-4">You are not currently assigned to any projects.</p>
              ) : (
                myProjects.slice(0, 3).map((proj) => {
                  const projTasks = tasks.filter((t) => t.projectId === proj.id);
                  const completedProjTasks = projTasks.filter((t) => t.status === "Completed").length;
                  const progress = projTasks.length > 0 ? Math.round((completedProjTasks / projTasks.length) * 100) : 0;

                  return (
                    <div key={proj.id} className="py-4 first:pt-0 last:pb-0 space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-slate-800">{proj.name}</span>
                          <select
                            value={proj.status}
                            onChange={(e) => updateProject(proj.id, { status: e.target.value })}
                            className="text-xs font-semibold text-slate-500 bg-slate-50 border border-slate-200 rounded-lg px-2 py-0.5 outline-none cursor-pointer focus:border-blue-500 transition"
                          >
                            <option value="Planning">Planning</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Completed">Completed</option>
                          </select>
                        </div>
                        <span className="font-bold text-slate-700">{progress}%</span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                        <div className="h-full bg-blue-600 rounded-full" style={{ width: `${progress}%` }}></div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Pending Tasks Queue */}
          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900">Immediate Tasks</h3>
              <Link to="/employee/tasks" className="text-xs font-semibold text-blue-600 hover:underline">
                View Tasks
              </Link>
            </div>
            <div className="space-y-3">
              {myTasks.filter((t) => t.status !== "Completed").length === 0 ? (
                <p className="text-sm text-slate-400 py-4 text-center">All caught up! No incomplete tasks.</p>
              ) : (
                myTasks
                  .filter((t) => t.status !== "Completed")
                  .slice(0, 4)
                  .map((t) => (
                    <div key={t.id} className="flex items-start justify-between gap-3 p-3 rounded-xl bg-slate-50/50 hover:bg-slate-50 transition border border-slate-100/50">
                      <div className="space-y-0.5 flex-1 min-w-0">
                        <div className="text-xs font-semibold text-slate-800 line-clamp-1">{t.title}</div>
                        <div className="text-[10px] text-slate-400 font-medium">Due: {t.deadline}</div>
                      </div>
                      <div className="flex flex-col items-end gap-1 shrink-0">
                        <span className={`inline-block rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider ${
                          t.priority === "High" ? "bg-rose-50 text-rose-700 border border-rose-100" : t.priority === "Medium" ? "bg-amber-50 text-amber-700 border border-amber-100" : "bg-blue-50 text-blue-700 border border-blue-100"
                        }`}>
                          {t.priority}
                        </span>
                        <select
                          value={t.status}
                          onChange={(e) => updateTask(t.id, { status: e.target.value })}
                          className="text-[10px] font-semibold text-slate-500 bg-slate-50 border border-slate-200 rounded-lg px-2 py-0.5 outline-none cursor-pointer focus:border-blue-500 transition"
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
        </div>
      </div>
    </DashboardLayout>
  );
}

export default EmployeeDashboard;
