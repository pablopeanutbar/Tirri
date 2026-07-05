import { useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import { useAuth, useData } from "../../hooks";
import { FiSearch } from "react-icons/fi";
import TaskCard from "../../components/ui/TaskCard";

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

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">My Tasks</h1>
          <p className="mt-1 text-sm text-slate-500">
            Track, execute, and update the status of your assigned tasks.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="relative flex-1 max-w-md">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
              <FiSearch />
            </span>
            <input
              type="text"
              placeholder="Search by title, description or project..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div className="flex gap-1.5 bg-slate-100 p-1 rounded-xl shrink-0 self-start sm:self-auto">
            {["All", "Pending", "In Progress", "Completed"].map((status) => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`rounded-lg px-4 py-1.5 text-xs font-bold transition cursor-pointer ${
                  statusFilter === status
                    ? "bg-white text-slate-900 shadow-xs"
                    : "text-slate-500 hover:text-slate-900"
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        {/* Tasks List */}
        <div className="space-y-4">
          {filteredTasks.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-200 p-12 text-center text-slate-400">
              No tasks found in this queue.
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
        </div>
      </div>
    </DashboardLayout>
  );
}

export default EmployeeTasks;
