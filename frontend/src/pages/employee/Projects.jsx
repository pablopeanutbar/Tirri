import DashboardLayout from "../../layouts/DashboardLayout";
import { useAuth, useData } from "../../hooks";
import ProjectCard from "../../components/ui/ProjectCard";
import { motion } from "framer-motion";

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
            ASSIGNED ARCHITECTURES
          </span>
          <h1 className="text-2xl font-bold tracking-tight text-white mt-1">My Projects</h1>
          <p className="text-xs text-zinc-400 mt-1">
            View details and tracking metrics of projects you are assigned to.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div variants={itemVariants} className="grid gap-6 md:grid-cols-2">
          {myProjects.length === 0 ? (
            <div
              className="col-span-full p-12 text-center border-dashed border-2 rounded-2xl"
              style={{ background: "rgba(24, 24, 27, 0.4)", borderColor: "#27272A", color: "#71717A" }}
            >
              You are not currently assigned to any active project vectors.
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
        </motion.div>
      </motion.div>
    </DashboardLayout>
  );
}

export default EmployeeProjects;
