import DashboardLayout from "../../layouts/DashboardLayout";
import { useData } from "../../hooks";
import { FiCheckCircle, FiClock, FiActivity, FiFolder } from "react-icons/fi";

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

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Reports & Analytics</h1>
          <p className="mt-1 text-sm text-slate-500">
            Monitor real-time task completion, project statuses, and overall resource allocation.
          </p>
        </div>

        {/* Global Stats Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xs flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 shrink-0">
              <FiFolder size={22} />
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">Total Projects</div>
              <div className="mt-1 text-2xl font-bold text-slate-900">{projects.length}</div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xs flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-50 text-slate-600 shrink-0">
              <FiClock size={22} />
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">Tasks Pending</div>
              <div className="mt-1 text-2xl font-bold text-slate-900">{pendingTasks}</div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xs flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 shrink-0">
              <FiActivity size={22} />
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">In Progress</div>
              <div className="mt-1 text-2xl font-bold text-slate-900">{inProgressTasks}</div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xs flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 shrink-0">
              <FiCheckCircle size={22} />
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">Completed</div>
              <div className="mt-1 text-2xl font-bold text-slate-900">{completedTasks}</div>
            </div>
          </div>
        </div>

        {/* Global Progress Card */}
        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xs">
          <h3 className="text-base font-bold text-slate-900">Overall Task Completion Rate</h3>
          <div className="mt-4 flex items-center gap-4">
            <div className="relative h-4 w-full rounded-full bg-slate-100 overflow-hidden">
              <div
                className="h-full rounded-full bg-blue-600 transition-all duration-500"
                style={{ width: `${taskCompletionRate}%` }}
              ></div>
            </div>
            <span className="text-lg font-extrabold text-slate-900 shrink-0">{taskCompletionRate}%</span>
          </div>
          <div className="mt-4 grid grid-cols-3 text-xs text-slate-400 font-medium border-t pt-4">
            <div className="text-center">
              <span className="inline-block h-2 w-2 rounded-full bg-slate-400 mr-1.5"></span>
              Pending: {pendingTasks}
            </div>
            <div className="text-center border-x">
              <span className="inline-block h-2 w-2 rounded-full bg-blue-500 mr-1.5"></span>
              In Progress: {inProgressTasks}
            </div>
            <div className="text-center">
              <span className="inline-block h-2 w-2 rounded-full bg-emerald-500 mr-1.5"></span>
              Completed: {completedTasks}
            </div>
          </div>
        </div>

        {/* Projects Progress Breakdown */}
        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xs space-y-4">
          <div>
            <h3 className="text-base font-bold text-slate-900">Project Performance</h3>
            <p className="text-xs text-slate-400 mt-1">Completion rate per active project based on assigned tasks.</p>
          </div>
          <div className="space-y-5">
            {projectStats.length === 0 ? (
              <p className="text-sm text-slate-400 text-center py-6">No projects to evaluate.</p>
            ) : (
              projectStats.map((proj) => (
                <div key={proj.id} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <div>
                      <span className="font-semibold text-slate-800">{proj.name}</span>
                      <span className="ml-2 text-xs text-slate-400">
                        ({proj.completedTasks}/{proj.totalTasks} Tasks)
                      </span>
                    </div>
                    <span className="font-bold text-slate-800">{proj.progress}%</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        proj.progress === 100
                          ? "bg-emerald-600"
                          : proj.progress > 50
                          ? "bg-blue-600"
                          : proj.progress > 0
                          ? "bg-amber-500"
                          : "bg-slate-300"
                      }`}
                      style={{ width: `${proj.progress}%` }}
                    ></div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default HRReports;
