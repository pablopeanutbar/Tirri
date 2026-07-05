import DashboardLayout from "../../layouts/DashboardLayout";
import { useAuth, useData } from "../../hooks";
import { FiUsers, FiFolder, FiCheckSquare, FiTrendingUp } from "react-icons/fi";
import { Link } from "react-router-dom";

function HRDashboard() {
  const { user } = useAuth();
  const { projects, employees, tasks } = useData();

  // Calculations
  const activeProjectsCount = projects.length;
  const activeEmployeesCount = employees.filter((e) => e.status === "Active").length;
  const activeTasksCount = tasks.filter((t) => t.status !== "Completed").length;
  const completedTasksCount = tasks.filter((t) => t.status === "Completed").length;
  const completionRate = tasks.length > 0 ? Math.round((completedTasksCount / tasks.length) * 100) : 0;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Welcome Section */}
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
            Welcome back, {user?.name || "Manager"}!
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Here's what is happening with your projects and team today.
          </p>
        </div>

        {/* Quick Analytics Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <Link to="/hr/projects" className="group rounded-2xl border border-slate-100 bg-white p-6 shadow-xs hover:border-blue-500 hover:shadow-md transition duration-300">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Projects</span>
                <h3 className="mt-1 text-3xl font-extrabold text-slate-900">{activeProjectsCount}</h3>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition duration-300">
                <FiFolder size={22} />
              </div>
            </div>
            <div className="mt-4 text-xs text-slate-400 font-medium">View all active campaigns</div>
          </Link>

          <Link to="/hr/employees" className="group rounded-2xl border border-slate-100 bg-white p-6 shadow-xs hover:border-blue-500 hover:shadow-md transition duration-300">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Team Size</span>
                <h3 className="mt-1 text-3xl font-extrabold text-slate-900">{activeEmployeesCount}</h3>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition duration-300">
                <FiUsers size={22} />
              </div>
            </div>
            <div className="mt-4 text-xs text-slate-400 font-medium">Manage employee directory</div>
          </Link>

          <Link to="/hr/tasks" className="group rounded-2xl border border-slate-100 bg-white p-6 shadow-xs hover:border-blue-500 hover:shadow-md transition duration-300">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Active Tasks</span>
                <h3 className="mt-1 text-3xl font-extrabold text-slate-900">{activeTasksCount}</h3>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition duration-300">
                <FiCheckSquare size={22} />
              </div>
            </div>
            <div className="mt-4 text-xs text-slate-400 font-medium">Assign or review task statuses</div>
          </Link>

          <Link to="/hr/reports" className="group rounded-2xl border border-slate-100 bg-white p-6 shadow-xs hover:border-blue-500 hover:shadow-md transition duration-300">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Task Progress</span>
                <h3 className="mt-1 text-3xl font-extrabold text-slate-900">{completionRate}%</h3>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition duration-300">
                <FiTrendingUp size={22} />
              </div>
            </div>
            <div className="mt-4 text-xs text-slate-400 font-medium">Open performance reports</div>
          </Link>
        </div>

        {/* Dashboard Split Sections */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Active Projects List */}
          <div className="lg:col-span-2 rounded-2xl border border-slate-100 bg-white p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900">Project Progress</h3>
              <Link to="/hr/projects" className="text-xs font-semibold text-blue-600 hover:underline">
                View All
              </Link>
            </div>
            <div className="divide-y divide-slate-100">
              {projects.length === 0 ? (
                <p className="text-sm text-slate-400 py-4">No active projects found.</p>
              ) : (
                projects.slice(0, 3).map((proj) => {
                  const projTasks = tasks.filter((t) => t.projectId === proj.id);
                  const completedProjTasks = projTasks.filter((t) => t.status === "Completed").length;
                  const progress = projTasks.length > 0 ? Math.round((completedProjTasks / projTasks.length) * 100) : 0;

                  return (
                    <div key={proj.id} className="py-4 first:pt-0 last:pb-0 space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-semibold text-slate-800">{proj.name}</span>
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

          {/* Recent Tasks List */}
          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900">Recent Tasks</h3>
              <Link to="/hr/tasks" className="text-xs font-semibold text-blue-600 hover:underline">
                View All
              </Link>
            </div>
            <div className="space-y-3">
              {tasks.length === 0 ? (
                <p className="text-sm text-slate-400 py-4">No tasks found.</p>
              ) : (
                tasks.slice(-4).reverse().map((t) => (
                  <div key={t.id} className="flex items-start justify-between gap-3 p-3 rounded-xl bg-slate-50/50 hover:bg-slate-50 transition border border-slate-100/50">
                    <div className="space-y-0.5">
                      <div className="text-xs font-semibold text-slate-800 line-clamp-1">{t.title}</div>
                      <div className="text-[10px] text-slate-400 font-medium">Due: {t.deadline}</div>
                    </div>
                    <span className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      t.status === "Completed" ? "bg-emerald-50 text-emerald-700" : t.status === "In Progress" ? "bg-blue-50 text-blue-700" : "bg-slate-100 text-slate-600"
                    }`}>
                      {t.status}
                    </span>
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

export default HRDashboard;