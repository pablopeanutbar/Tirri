import DashboardLayout from "../../layouts/DashboardLayout";
import { useAuth, useData } from "../../hooks";
import ProjectCard from "../../components/ui/ProjectCard";

function EmployeeProjects() {
  const { user } = useAuth();
  const { employees, projects, tasks, updateProject } = useData();

  // Current employee ID
  const currentEmployee = employees.find(
    (emp) => emp.email.toLowerCase() === user?.email.toLowerCase()
  );
  const empId = currentEmployee?.id || "";

  // Projects assigned to this employee
  const myProjects = projects.filter((p) => p.assignedEmployees.includes(empId));

  const handleStatusChange = (projectId, newStatus) => {
    updateProject(projectId, { status: newStatus });
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">My Projects</h1>
          <p className="mt-1 text-sm text-slate-500">
            View details and tracking metrics of projects you are assigned to.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {myProjects.length === 0 ? (
            <div className="col-span-full rounded-2xl border border-dashed border-slate-200 p-12 text-center text-slate-400">
              You are not currently assigned to any active projects.
            </div>
          ) : (
            myProjects.map((proj) => {
              // Task progress calculation
              const projTasks = tasks.filter((t) => t.projectId === proj.id);
              const completedProjTasks = projTasks.filter((t) => t.status === "Completed").length;
              const progress = projTasks.length > 0 ? Math.round((completedProjTasks / projTasks.length) * 100) : 0;

              // COWORKERS list (excluding self)
              const coworkers = employees.filter(
                (emp) => proj.assignedEmployees.includes(emp.id) && emp.id !== empId
              );

              const coworkerText = coworkers.length === 0
                ? "No teammates assigned"
                : `Working with ${coworkers.length} teammate${coworkers.length > 1 ? "s" : ""}`;

              return (
                <ProjectCard
                  key={proj.id}
                  project={proj}
                  assignedMembers={coworkers}
                  progress={progress}
                  coworkerText={coworkerText}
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

export default EmployeeProjects;
